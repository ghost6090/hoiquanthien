'use client'

export default function LibraryPage() {
  return (
    <main className="max-w-3xl mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold text-[#a97c50] mb-8 text-center">Thư viện thiền</h1>
      <p className="text-center text-zinc-700 mb-10">
        Chọn một danh mục bên dưới để bắt đầu hành trình thiền phù hợp với bạn.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <section className="p-6 bg-white rounded-xl shadow">
          <h2 className="text-xl font-semibold text-[#a97c50] mb-2">Thiền nhập môn</h2>
          <p className="text-zinc-700 mb-2 text-justify">
            Bạn đang muốn tìm kiếm sự bình yên và tập trung? Hãy bắt đầu hành trình của bạn tại đây. Phần này được thiết kế dành riêng cho những ai chưa từng thiền, giúp bạn dễ dàng làm quen với những bước cơ bản nhất.
          </p>
          <a href="/library/beginner" className="text-[#7b3f00] hover:underline">Bắt đầu →</a>
        </section>
        <section className="p-6 bg-white rounded-xl shadow">
          <h2 className="text-xl font-semibold text-[#a97c50] mb-2">Thiền cơ bản</h2>
          <p className="text-zinc-700 mb-2 text-justify">
            Đã nắm vững kiến thức cơ bản? Giờ là lúc đi sâu hơn vào việc thực hành. Phần này giới thiệu các kỹ thuật thiền phổ biến, giúp bạn ứng dụng thiền vào cuộc sống hàng ngày để đạt được sự an yên và cân bằng.
          </p>
          <a href="/library/basic" className="text-[#7b3f00] hover:underline">Thực hành ngay →</a>
        </section>
        <section className="p-6 bg-white rounded-xl shadow">
          <h2 className="text-xl font-semibold text-[#a97c50] mb-2">Thiền chuyên sâu</h2>
          <p className="text-zinc-700 mb-2 text-justify">
            Đã có nền tảng vững chắc? Giờ là lúc bạn khám phá những trải nghiệm thiền sâu hơn. Phần này cung cấp kiến thức nâng cao giúp bạn tìm hiểu về tâm thức và phát triển nội tại.
          </p>
          <a href="/library/advanced" className="text-[#7b3f00] hover:underline">Khám phá tâm thức →</a>
        </section>
        <section className="p-6 bg-white rounded-xl shadow">
          <h2 className="text-xl font-semibold text-[#a97c50] mb-2">Thiền ứng dụng</h2>
          <p className="text-zinc-700 mb-2 text-justify">
            Hơn cả một kỹ năng, thiền là một lối sống. Phần này sẽ hướng dẫn bạn cách ứng dụng thiền trong công việc, học tập, để làm chủ cảm xúc và cải thiện sức khỏe toàn diện.
          </p>
          <a href="/library/application" className="text-[#7b3f00] hover:underline">Áp dụng ngay →</a>
        </section>
      </div>
    </main>
  )
}