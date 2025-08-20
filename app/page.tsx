'use client'
import { motion } from 'motion/react'
import { XIcon } from 'lucide-react'
import { Spotlight } from '@/components/ui/spotlight'
import { Magnetic } from '@/components/ui/magnetic'
import {
  MorphingDialog,
  MorphingDialogTrigger,
  MorphingDialogContent,
  MorphingDialogClose,
  MorphingDialogContainer,
} from '@/components/ui/morphing-dialog'
import Link from 'next/link'
import { AnimatedBackground } from '@/components/ui/animated-background'
import {
  PROJECTS,
  WORK_EXPERIENCE,
  BLOG_POSTS,
  EMAIL,
  SOCIAL_LINKS,
} from './data'

const VARIANTS_CONTAINER = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const VARIANTS_SECTION = {
  hidden: { opacity: 0, y: 20, filter: 'blur(8px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)' },
}

const TRANSITION_SECTION = {
  duration: 0.3,
}

type ProjectVideoProps = {
  src: string
}

function ProjectVideo({ src }: ProjectVideoProps) {
  return (
    <MorphingDialog
      transition={{
        type: 'spring',
        bounce: 0,
        duration: 0.3,
      }}
    >
      <MorphingDialogTrigger>
        <video
          src={src}
          autoPlay
          loop
          muted
          className="aspect-video w-full cursor-zoom-in rounded-xl"
        />
      </MorphingDialogTrigger>
      <MorphingDialogContainer>
        <MorphingDialogContent className="relative aspect-video rounded-2xl bg-zinc-50 p-1 ring-1 ring-zinc-200/50 ring-inset dark:bg-zinc-950 dark:ring-zinc-800/50">
          <video
            src={src}
            autoPlay
            loop
            muted
            className="aspect-video h-[50vh] w-full rounded-xl md:h-[70vh]"
          />
        </MorphingDialogContent>
        <MorphingDialogClose
          className="fixed top-6 right-6 h-fit w-fit rounded-full bg-white p-1"
          variants={{
            initial: { opacity: 0 },
            animate: {
              opacity: 1,
              transition: { delay: 0.3, duration: 0.1 },
            },
            exit: { opacity: 0, transition: { duration: 0 } },
          }}
        >
          <XIcon className="h-5 w-5 text-zinc-500" />
        </MorphingDialogClose>
      </MorphingDialogContainer>
    </MorphingDialog>
  )
}

function MagneticSocialLink({
  children,
  link,
}: {
  children: React.ReactNode
  link: string
}) {
  return (
    <Magnetic springOptions={{ bounce: 0 }} intensity={0.3}>
      <a
        href={link}
        className="group relative inline-flex shrink-0 items-center gap-[1px] rounded-full bg-zinc-100 px-2.5 py-1 text-sm text-black transition-colors duration-200 hover:bg-zinc-950 hover:text-zinc-50 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700"
      >
        {children}
        <svg
          width="15"
          height="15"
          viewBox="0 0 15 15"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-3 w-3"
        >
          <path
            d="M3.64645 11.3536C3.45118 11.1583 3.45118 10.8417 3.64645 10.6465L10.2929 4L6 4C5.72386 4 5.5 3.77614 5.5 3.5C5.5 3.22386 5.72386 3 6 3L11.5 3C11.6326 3 11.7598 3.05268 11.8536 3.14645C11.9473 3.24022 12 3.36739 12 3.5L12 9.00001C12 9.27615 11.7761 9.50001 11.5 9.50001C11.2239 9.50001 11 9.27615 11 9.00001V4.70711L4.35355 11.3536C4.15829 11.5488 3.84171 11.5488 3.64645 11.3536Z"
            fill="currentColor"
            fillRule="evenodd"
            clipRule="evenodd"
          ></path>
        </svg>
      </a>
    </Magnetic>
  )
}

export default function Personal() {
  return (
    <>
      {/* Nhạc nền tự động phát, lặp lại, ẩn controls */}
      <audio
        src="/nhac1.mp3"
        autoPlay
        loop
        controls={false}
        style={{ display: 'none' }}
      />
      <motion.main
        className="space-y-24 font-[serif] min-h-screen"
        style={{ fontFamily: `'Playfair Display', 'Times New Roman', serif` }}
        variants={VARIANTS_CONTAINER}
        initial="hidden"
        animate="visible"
      >
        <motion.section
          variants={VARIANTS_SECTION}
          transition={TRANSITION_SECTION}
        >
          <div className="w-full flex flex-col items-center mt-0 mb-2">
            <img
              src="/image%20copy.png"
              alt="Thiền"
              style={{ width: "600px", height: "400px", objectFit: "cover" }}
              className="mb-2 rounded-2xl shadow-lg"
            />
            <span
              className="italic text-lg text-[#a97c50] text-center mb-2"
              style={{ fontFamily: `'Playfair Display', serif` }}
            >
              "Bình an đến từ bên trong bạn. Đừng tìm nó bên ngoài."
            </span>
          </div>
          <h3
            className="mb-1 text-3xl font-bold text-[#7b3f00] tracking-wide"
            style={{ fontFamily: `'Playfair Display', serif` }}
          >
            Các chủ đề nổi bật
          </h3>
          <p
            className="mb-8 mt-0 text-lg text-zinc-700"
            style={{ fontFamily: `'Montserrat', 'Arial', sans-serif` }}
          >
            Khám phá những chủ đề thiền định được chọn lọc, giúp bạn tìm thấy sự bình an, cân bằng và phát triển bản thân mỗi ngày.
          </p>
          <div
            className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3"
          >
            {/* Card 1 */}
            <div className="rounded-2xl border border-[#e0c9b2] bg-white/95 p-8 shadow-lg hover:shadow-2xl transition-all flex flex-col justify-between min-h-[200px] text-justify">
              <div>
                <h4 className="font-semibold text-lg mb-2 text-[#a97c50] tracking-wide text-left" style={{ fontFamily: `'Playfair Display', serif` }}>
                  Thiền cho người mới bắt đầu
                </h4>
                <p className="text-zinc-800 mb-5 leading-relaxed min-h-[60px] text-justify" style={{ fontFamily: `'Montserrat', sans-serif` }}>
                  Lộ trình làm quen với thiền định để thiết lập thói quen nuôi dưỡng sự an yên tinh thần mỗi ngày.
                </p>
              </div>
              <a
                href="/library/beginner"
                className="inline-block font-medium text-white bg-gradient-to-r from-[#a97c50] to-[#e0c9b2] px-5 py-2 rounded-full shadow hover:from-[#7b3f00] hover:to-[#e0c9b2] transition text-left"
                style={{ fontFamily: `'Montserrat', sans-serif` }}
              >
                Khám phá →
              </a>
            </div>
            {/* Card 2 */}
            <div className="rounded-2xl border border-[#e0c9b2] bg-white/95 p-8 shadow-lg hover:shadow-2xl transition-all flex flex-col justify-between min-h-[200px] text-justify">
              <div>
                <h4 className="font-semibold text-lg mb-2 text-[#a97c50] tracking-wide text-left" style={{ fontFamily: `'Playfair Display', serif` }}>
                  Thiền và quản lý cảm xúc
                </h4>
                <p className="text-zinc-800 mb-5 leading-relaxed min-h-[60px] text-justify" style={{ fontFamily: `'Montserrat', sans-serif` }}>
                  Để tâm hồn được bình yên, hãy học cách chuyển hóa những cảm xúc tiêu cực, nuôi dưỡng sự an lành và sống trọn vẹn với nguồn năng lượng tích cực.
                </p>
              </div>
              <a
                href="/library/emotion"
                className="inline-block font-medium text-white bg-gradient-to-r from-[#a97c50] to-[#e0c9b2] px-5 py-2 rounded-full shadow hover:from-[#7b3f00] hover:to-[#e0c9b2] transition text-left"
                style={{ fontFamily: `'Montserrat', sans-serif` }}
              >
                Tìm hiểu thêm →
              </a>
            </div>
            {/* Card 3 */}
            <div className="rounded-2xl border border-[#e0c9b2] bg-white/95 p-8 shadow-lg hover:shadow-2xl transition-all flex flex-col justify-between min-h-[200px] text-justify">
              <div>
                <h4 className="font-semibold text-lg mb-2 text-[#a97c50] tracking-wide text-left" style={{ fontFamily: `'Playfair Display', serif` }}>
                  Thiền chánh niệm
                </h4>
                <p className="text-zinc-800 mb-5 leading-relaxed min-h-[60px] text-justify" style={{ fontFamily: `'Montserrat', sans-serif` }}>
                  Hãy để tâm trí bạn lắng đọng trong khoảnh khắc hiện tại, sống trọn vẹn với chính mình và tìm thấy sự bình yên giữa bộn bề cuộc sống.
                </p>
              </div>
              <a
                href="/library/mindfulness"
                className="inline-block font-medium text-white bg-gradient-to-r from-[#a97c50] to-[#e0c9b2] px-5 py-2 rounded-full shadow hover:from-[#7b3f00] hover:to-[#e0c9b2] transition text-left"
                style={{ fontFamily: `'Montserrat', sans-serif` }}
              >
                Xem chi tiết →
              </a>
            </div>
            {/* Card 4 */}
            <div className="rounded-2xl border border-[#e0c9b2] bg-white/95 p-8 shadow-lg hover:shadow-2xl transition-all flex flex-col justify-between min-h-[200px] text-justify">
              <div>
                <h4 className="font-semibold text-lg mb-2 text-[#a97c50] tracking-wide text-left" style={{ fontFamily: `'Playfair Display', serif` }}>
                  Thiền thư giãn và ngủ ngon
                </h4>
                <p className="text-zinc-800 mb-5 leading-relaxed min-h-[60px] text-justify" style={{ fontFamily: `'Montserrat', sans-serif` }}>
                  Giúp bạn xoa dịu tâm trí, đi sâu vào trạng thái thư giãn và tận hưởng một giấc ngủ ngon lành, trọn vẹn.
                </p>
              </div>
              <a
                href="/library/relax-sleep"
                className="inline-block font-medium text-white bg-gradient-to-r from-[#a97c50] to-[#e0c9b2] px-5 py-2 rounded-full shadow hover:from-[#7b3f00] hover:to-[#e0c9b2] transition text-left"
                style={{ fontFamily: `'Montserrat', sans-serif` }}
              >
                Thư giãn ngay →
              </a>
            </div>
            {/* Card 5 */}
            <div className="rounded-2xl border border-[#e0c9b2] bg-white/95 p-8 shadow-lg hover:shadow-2xl transition-all flex flex-col justify-between min-h-[200px] text-justify">
              <div>
                <h4 className="font-semibold text-lg mb-2 text-[#a97c50] tracking-wide text-left" style={{ fontFamily: `'Playfair Display', serif` }}>
                  Thiền phát triển lòng từ bi
                </h4>
                <p className="text-zinc-800 mb-5 leading-relaxed min-h-[60px] text-justify" style={{ fontFamily: `'Montserrat', sans-serif` }}>
                  Phương pháp nuôi dưỡng lòng yêu thương, xây dựng lối sống tích cực và lan tỏa năng lượng tốt đẹp ra xung quanh.
                </p>
              </div>
              <a
                href="/library/compassion"
                className="inline-block font-medium text-white bg-gradient-to-r from-[#a97c50] to-[#e0c9b2] px-5 py-2 rounded-full shadow hover:from-[#7b3f00] hover:to-[#e0c9b2] transition text-left"
                style={{ fontFamily: `'Montserrat', sans-serif` }}
              >
                Tìm hiểu →
              </a>
            </div>
            {/* Card 6 */}
            <div className="rounded-2xl border border-[#e0c9b2] bg-white/95 p-8 shadow-lg hover:shadow-2xl transition-all flex flex-col justify-between min-h-[200px] text-justify">
              <div>
                <h4 className="font-semibold text-lg mb-2 text-[#a97c50] tracking-wide text-left" style={{ fontFamily: `'Playfair Display', serif` }}>
                  Thiền sáng tạo - phát triển bản thân
                </h4>
                <p className="text-zinc-800 mb-5 leading-relaxed min-h-[60px] text-justify" style={{ fontFamily: `'Montserrat', sans-serif` }}>
                  Giúp bạn khơi nguồn những ý tưởng đột phá, phát triển bản thân toàn diện và sống một cuộc đời chủ động.
                </p>
              </div>
              <a
                href="/library/creativity"
                className="inline-block font-medium text-white bg-gradient-to-r from-[#a97c50] to-[#e0c9b2] px-5 py-2 rounded-full shadow hover:from-[#7b3f00] hover:to-[#e0c9b2] transition text-left"
                style={{ fontFamily: `'Montserrat', sans-serif` }}
              >
                Khám phá →
              </a>
            </div>
          </div>
        </motion.section>

        <motion.section
          variants={VARIANTS_SECTION}
          transition={TRANSITION_SECTION}
        >
          <h3
            className="mb-5 text-2xl font-bold text-[#7b3f00] tracking-wide"
            style={{ fontFamily: `'Playfair Display', serif` }}
          >
            Câu hỏi thường gặp về thiền
          </h3>
          <div className="flex flex-col space-y-4">
            <a
              href="/faq/thien-la-gi"
              className="block rounded-xl bg-white/80 p-4 shadow hover:bg-[#f5e9dd] transition font-semibold text-zinc-800 hover:underline"
              style={{ fontFamily: `'Playfair Display', serif` }}
            >
              Thiền là gì?
            </a>
            <a
              href="/faq/loi-ich-cua-thien"
              className="block rounded-xl bg-white/80 p-4 shadow hover:bg-[#f5e9dd] transition font-semibold text-zinc-800 hover:underline"
              style={{ fontFamily: `'Playfair Display', serif` }}
            >
              Thiền mang lại những lợi ích gì?
            </a>
            <a
              href="/faq/nguoi-moi-bat-dau-thien-nhu-the-nao"
              className="block rounded-xl bg-white/80 p-4 shadow hover:bg-[#f5e9dd] transition font-semibold text-zinc-800 hover:underline"
              style={{ fontFamily: `'Playfair Display', serif` }}
            >
              Người mới bắt đầu nên thiền như thế nào?
            </a>
            <a
              href="/faq/thien-bao-lau-moi-co-hieu-qua"
              className="block rounded-xl bg-white/80 p-4 shadow hover:bg-[#f5e9dd] transition font-semibold text-zinc-800 hover:underline"
              style={{ fontFamily: `'Playfair Display', serif` }}
            >
              Thiền bao lâu thì có hiệu quả?
            </a>
            <a
              href="/faq/thien-co-can-khong-gian-dac-biet-khong"
              className="block rounded-xl bg-white/80 p-4 shadow hover:bg-[#f5e9dd] transition font-semibold text-zinc-800 hover:underline"
              style={{ fontFamily: `'Playfair Display', serif` }}
            >
              Thiền có cần không gian đặc biệt không?
            </a>
          </div>
        </motion.section>

        <motion.section
          variants={VARIANTS_SECTION}
          transition={TRANSITION_SECTION}
        >
          <h3
            className="mb-3 text-2xl font-bold text-[#7b3f00]"
            style={{ fontFamily: `'Playfair Display', serif` }}
          >
            Blog Thiền & Sống An
          </h3>
          <div className="flex flex-col space-y-0">
            <div className="mb-4">
              <a
                href="/blog/5-phut-thien-moi-ngay"
                className="font-semibold text-[#a97c50] hover:text-[#7b3f00] hover:underline text-lg transition-colors"
                style={{ fontFamily: `'Playfair Display', serif` }}
              >
                5 phút thiền mỗi ngày cho người bận rộn
              </a>
              <p className="text-zinc-700 text-base" style={{ fontFamily: `'Montserrat', sans-serif` }}>
                Bí quyết đơn giản để duy trì thói quen thiền dù lịch trình dày đặc.
              </p>
            </div>
            <div className="mb-4">
              <a
                href="/blog/thien-va-suc-khoe-tinh-than"
                className="font-semibold text-[#a97c50] hover:text-[#7b3f00] hover:underline text-lg transition-colors"
                style={{ fontFamily: `'Playfair Display', serif` }}
              >
                Thiền và sức khỏe tinh thần
              </a>
              <p className="text-zinc-700 text-base" style={{ fontFamily: `'Montserrat', sans-serif` }}>
                Lợi ích của thiền đối với tâm trí và cảm xúc, cách bắt đầu cho người mới.
              </p>
            </div>
            <div className="mb-4">
              <a
                href="/blog/khong-gian-thien-tai-nha"
                className="font-semibold text-[#a97c50] hover:text-[#7b3f00] hover:underline text-lg transition-colors"
                style={{ fontFamily: `'Playfair Display', serif` }}
              >
                Không gian thiền tại nhà
              </a>
              <p className="text-zinc-700 text-base" style={{ fontFamily: `'Montserrat', sans-serif` }}>
                Gợi ý tạo góc thiền lý tưởng giúp bạn dễ dàng thực hành mỗi ngày.
              </p>
            </div>
          </div>
        </motion.section>
      </motion.main>
    </>
  )
}

