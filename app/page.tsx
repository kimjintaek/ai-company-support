import FounderEntry from "@/app/components/FounderEntry";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <section className="mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-6 py-20 text-center">
        <div className="mb-6 rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
          기업지원사업 AI 진단 플랫폼
        </div>

        <h1 className="max-w-4xl text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
          내 회사 지원사업
          <span className="mt-4 block text-blue-600 sm:mt-6">정책자금 정보 + 필요 시 전문가 상담</span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-600">
          정책자금과 기업지원사업에 관한 기본 정보와 검토 방향을 확인하고,
          <br />
          기업정보와 궁금한 사항을 무료로 등록하세요.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm font-medium text-gray-700">
          <span className="rounded-full bg-gray-100 px-4 py-2">
            기본 이용 무료
          </span>
          <span className="rounded-full bg-gray-100 px-4 py-2">
            정책자금 검토 방향
          </span>
          <span className="rounded-full bg-gray-100 px-4 py-2">
            필요 시 전문가 상담
          </span>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a
            href="/diagnosis"
            className="rounded-xl bg-blue-600 px-8 py-4 text-lg font-semibold text-white shadow-lg transition hover:bg-blue-700"
          >
            무료 기업정보 등록 및 문의
          </a>
          <a
            href="/login"
            className="rounded-xl border border-gray-300 bg-white px-8 py-4 text-lg font-semibold text-gray-800 transition hover:bg-gray-50"
          >
            고객 로그인
          </a>
        </div>

        <FounderEntry className="mt-4 inline-flex rounded-xl bg-blue-50 px-6 py-3 font-semibold text-blue-800 hover:bg-blue-100" />
        <p className="mt-4 text-sm text-gray-500">
          무료 정보 확인 → 기업정보 등록·문의 → 필요한 경우 전문 상담 별도 협의
        </p>

        <footer className="mt-16 w-full text-center">
          <a
            href="/admin/login"
            className="text-xs text-gray-400 transition hover:text-gray-600"
          >
            관리자 로그인
          </a>
        </footer>
      </section>
    </main>
  );
}
