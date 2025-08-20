'use client'
import Link from 'next/link'
import { Typewriter } from 'react-simple-typewriter'

export function Header() {
  return (
    <header className="mb-8 flex flex-col items-center">
      <Link
        href="/"
        className="font-bold text-1xl md:text-2xl text-center block mx-auto"
        style={{ color: '#7b3f00' }}
      >
        THIỀN ĐỊNH - CÁNH CỬA BƯỚC ĐẾN BÌNH YÊN
      </Link>
        <p className="text-zinc-600 dark:text-zinc-500 italic text-justify text-base mt-2 max-w-3xl">
        Cuộc sống hối hả đôi khi khiến bạn cảm thấy lạc lối. Thiền định chính là cánh cửa để bạn trở về với ngôi nhà nội tâm, nơi tâm hồn được nghỉ ngơi. Mỗi phút thiền định là một món quà bạn dành cho chính mình, để lắng nghe tiếng nói bên trong, gạt bỏ những muộn phiền và tái tạo năng lượng. Hãy để thiền định trở thành một phần không thể thiếu trong cuộc sống của bạn, giúp bạn tìm thấy sự an lạc bền vững.
      </p>
      <nav className="flex flex-wrap justify-center gap-6 py-2">
        <Link href="/" className="hover:underline">Trang chủ</Link>
        <Link href="/about" className="hover:underline">Giới thiệu</Link>
        <Link href="/library" className="hover:underline">Thư viện thiền</Link>
        <Link href="/blog" className="hover:underline">Blog</Link>
        <Link href="/login" className="hover:underline">Đăng nhập</Link>
        <Link href="/signup" className="hover:underline">Đăng ký ngay</Link>
      </nav>
    </header>
  )
}