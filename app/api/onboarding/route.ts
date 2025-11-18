// Fichier : app/api/onboarding/route.ts
import { db } from "@/lib/db";
import { site_users } from "@/lib/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

