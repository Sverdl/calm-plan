import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const subscription = await request.json()

    // В реальном приложении здесь сохранение подписки в БД
    // Для MVP просто логируем
    console.log('Push subscription received:', JSON.stringify(subscription, null, 2))

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Push registration error:', error)
    return NextResponse.json(
      { error: 'Failed to register push subscription' },
      { status: 500 }
    )
  }
}
