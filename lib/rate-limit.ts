import { RateLimiterMemory } from 'rate-limiter-flexible'

// Giới hạn đăng nhập: 5 lần/15 phút mỗi IP
export const loginLimiter = new RateLimiterMemory({
  points: 5,
  duration: 15 * 60,
  blockDuration: 15 * 60,
})

// Giới hạn đăng ký: 3 lần/1 giờ mỗi IP
export const registerLimiter = new RateLimiterMemory({
  points: 3,
  duration: 60 * 60,
  blockDuration: 60 * 60,
})

export async function checkRateLimit(
  limiter: RateLimiterMemory,
  ip: string
): Promise<{ success: boolean; retryAfter?: number }> {
  try {
    await limiter.consume(ip)
    return { success: true }
  } catch (rejRes: any) {
    return {
      success: false,
      retryAfter: Math.ceil(rejRes.msBeforeNext / 1000),
    }
  }
}