import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Todo from "@/models/Todo";

// PUT - Update todo (toggle completed)
export async function PUT(req: Request, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const { completed } = await req.json();
    console.log(`✏️ Updating todo ${params.id} → completed: ${completed}`);

    const updated = await Todo.findByIdAndUpdate(params.id, { completed }, { new: true });
    if (!updated) {
      console.warn("⚠️ Todo not found:", params.id);
      return NextResponse.json({ error: "Todo not found" }, { status: 404 });
    }

    console.log("✅ Todo updated:", updated);
    return NextResponse.json(updated);
  } catch (error) {
    console.error("❌ Error updating todo:", error);
    return NextResponse.json({ error: "Failed to update todo" }, { status: 500 });
  }
}

// DELETE - Delete todo
export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    console.log("🗑️ Deleting todo:", params.id);

    const deleted = await Todo.findByIdAndDelete(params.id);
    if (!deleted) {
      console.warn("⚠️ Todo not found:", params.id);
      return NextResponse.json({ error: "Todo not found" }, { status: 404 });
    }

    console.log("✅ Todo deleted:", deleted);
    return NextResponse.json({ message: "Todo deleted successfully" });
  } catch (error) {
    console.error("❌ Error deleting todo:", error);
    return NextResponse.json({ error: "Failed to delete todo" }, { status: 500 });
  }
}
