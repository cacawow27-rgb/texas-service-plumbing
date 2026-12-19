import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { GALLERY_CATEGORIES } from "@/data/gallery";
import { readCMSOverrides, writeCMSOverrides, getSubmissions } from "@/lib/cms";

function checkAuth(req: Request): { ok: boolean; error?: string } {
  const configured = process.env.ADMIN_PASSCODE?.trim();
  if (!configured) {
    return {
      ok: false,
      error: "ADMIN_PASSCODE is not configured in .env.local on the server.",
    };
  }
  const provided = req.headers.get("x-admin-passcode")?.trim();
  if (!provided || provided !== configured) {
    return { ok: false, error: "Invalid admin passcode." };
  }
  return { ok: true };
}

function extractYouTubeId(input: string): string | null {
  const trimmed = input.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  const match = trimmed.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  return match ? match[1] : null;
}

export async function GET(req: Request) {
  const auth = checkAuth(req);
  if (!auth.ok) {
    return NextResponse.json({ ok: false, error: auth.error }, { status: 401 });
  }
  const [overrides, submissions] = await Promise.all([
    readCMSOverrides(),
    getSubmissions(),
  ]);
  return NextResponse.json({ ok: true, overrides, submissions });
}

export async function POST(req: Request) {
  const auth = checkAuth(req);
  if (!auth.ok) {
    return NextResponse.json({ ok: false, error: auth.error }, { status: 401 });
  }

  try {
    const contentType = req.headers.get("content-type") || "";
    const overrides = await readCMSOverrides();

    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      const action = String(formData.get("action") ?? "");
      if (action !== "add-photo") {
        return NextResponse.json({ ok: false, error: "Unsupported action." }, { status: 400 });
      }

      const categorySlug = String(formData.get("categorySlug") ?? "").trim();
      const title = String(formData.get("title") ?? "").trim();
      const description = String(formData.get("description") ?? "").trim();
      const isBeforeAfter = formData.get("isBeforeAfter") === "true";
      const file = formData.get("file");

      const cat = GALLERY_CATEGORIES.find((c) => c.slug === categorySlug);
      if (!cat || !title || !(file instanceof File) || file.size === 0) {
        return NextResponse.json(
          { ok: false, error: "Category, title, and image file are required." },
          { status: 400 }
        );
      }

      if (!file.type.startsWith("image/") || file.size > 8 * 1024 * 1024) {
        return NextResponse.json(
          { ok: false, error: "Please upload an image file up to 8 MB." },
          { status: 400 }
        );
      }

      const ext = path.extname(file.name) || ".jpg";
      const safeName = `custom-${Date.now()}${ext.replace(/[^a-zA-Z0-9.]/g, "")}`;
      const uploadDir = path.join(process.cwd(), "public", "assets", "uploads");
      await fs.mkdir(uploadDir, { recursive: true });
      const buf = Buffer.from(await file.arrayBuffer());
      await fs.writeFile(path.join(uploadDir, safeName), buf);

      const newPhoto = {
        id: `custom-photo-${Date.now()}`,
        categorySlug: cat.slug,
        categoryName: cat.name,
        title,
        description: description || `${cat.name} project by Texas Service Plumbing.`,
        src: `/assets/uploads/${safeName}`,
        alt: `Texas Service Plumbing ${title}`,
        width: 1200,
        height: 900,
        isBeforeAfter,
        originalUrl: "",
      };

      overrides.photos.unshift(newPhoto);
      await writeCMSOverrides(overrides);
      return NextResponse.json({ ok: true, item: newPhoto });
    }

    const body = await req.json();
    const action = body.action;

    if (action === "add-video") {
      const youtubeId = extractYouTubeId(String(body.youtubeUrl ?? ""));
      const title = String(body.title ?? "").trim();
      const category = String(body.category ?? "General Plumbing").trim();
      const description = String(body.description ?? "").trim();

      if (!youtubeId || !title) {
        return NextResponse.json(
          { ok: false, error: "Valid YouTube URL/ID and title are required." },
          { status: 400 }
        );
      }

      const newVideo = {
        id: `custom-vid-${Date.now()}`,
        youtubeId,
        title,
        thumbnail: `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`,
        category,
        description: description || `Plumbing video from Texas Service Plumbing.`,
      };

      overrides.videos.unshift(newVideo);
      await writeCMSOverrides(overrides);
      return NextResponse.json({ ok: true, item: newVideo });
    }

    if (action === "add-coupon") {
      const headline = String(body.headline ?? "").trim();
      const subheadline = String(body.subheadline ?? "").trim();
      const code = String(body.code ?? "").trim() || `TSP-${Date.now().toString().slice(-4)}`;
      const conditionsRaw = String(body.conditions ?? "").trim();
      const conditions = conditionsRaw
        ? conditionsRaw.split("\n").map((s) => s.trim()).filter(Boolean)
        : ["Must present coupon."];

      if (!headline || !subheadline) {
        return NextResponse.json(
          { ok: false, error: "Headline and subheadline are required." },
          { status: 400 }
        );
      }

      const newCoupon = {
        id: `custom-coupon-${Date.now()}`,
        headline,
        subheadline,
        conditions,
        code,
      };

      overrides.coupons.unshift(newCoupon);
      await writeCMSOverrides(overrides);
      return NextResponse.json({ ok: true, item: newCoupon });
    }

    return NextResponse.json({ ok: false, error: "Unknown action." }, { status: 400 });
  } catch (err) {
    console.error("Admin POST error:", err);
    const message =
      err instanceof Error && /EROFS|read-only|ENOTSUP/i.test(err.message)
        ? "This action needs persistent storage and is not supported on this hosting setup."
        : "Server error.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const auth = checkAuth(req);
  if (!auth.ok) {
    return NextResponse.json({ ok: false, error: auth.error }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const type = searchParams.get("type");
    const id = searchParams.get("id");
    if (!type || !id) {
      return NextResponse.json({ ok: false, error: "Missing type or id." }, { status: 400 });
    }

    const overrides = await readCMSOverrides();
    if (type === "photo") {
      overrides.photos = overrides.photos.filter((p) => p.id !== id);
    } else if (type === "video") {
      overrides.videos = overrides.videos.filter((v) => v.id !== id);
    } else if (type === "coupon") {
      overrides.coupons = overrides.coupons.filter((c) => c.id !== id);
    } else {
      return NextResponse.json({ ok: false, error: "Invalid type." }, { status: 400 });
    }

    await writeCMSOverrides(overrides);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Admin DELETE error:", err);
    const message =
      err instanceof Error && /EROFS|read-only|ENOTSUP/i.test(err.message)
        ? "This action needs persistent storage and is not supported on this hosting setup."
        : "Server error.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
