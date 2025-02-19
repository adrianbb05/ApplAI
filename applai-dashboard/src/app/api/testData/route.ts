import { getAllTestData } from "@/services/testDataService"
import { NextResponse } from "next/server"

export async function GET() {
  const testData = await getAllTestData()

  return NextResponse.json({ testData })
}
