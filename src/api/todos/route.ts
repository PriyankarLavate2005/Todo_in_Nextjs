import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Todo from "@/models/Todo";

// GET - Fetch all todos
export async function GET() {
  try {
    await connectDB();
    console.log("📥 Fetching all todos...");
    const todos = await Todo.find();
    console.log(`✅ Found ${todos.length} todos`);
    return NextResponse.json(todos);
  } catch (error) {
    console.error("❌ Error fetching todos:", error);
    return NextResponse.json({ error: "Failed to fetch todos" }, { status: 500 });
  }
}

// POST - Create new todo
export async function POST(req: Request) {
  try {
    await connectDB();
    const { title } = await req.json();

    console.log("🆕 Creating new todo:", title);
    const todo = await Todo.create({ title, completed: false });
    console.log("✅ Todo created:", todo);

    return NextResponse.json(todo);
  } catch (error) {
    console.error("❌ Error creating todo:", error);
    return NextResponse.json({ error: "Failed to create todo" }, { status: 500 });
  }
}
