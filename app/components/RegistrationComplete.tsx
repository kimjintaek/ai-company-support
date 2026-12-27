import Link from "next/link";
import FounderEntry from "@/app/components/FounderEntry";

export default function RegistrationComplete({ preview = false }: { preview?: boolean }) {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-3xl space-y-6">
        {preview && <p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-900">미리보기입니다. 실제 기업 등록이나 문의가 접수되지 않았습니다.</p>}
        <section className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
          <p className="text-sm font-semibold text-blue-700">무료 기업정보 등록 완료</p>
          <h1 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">무료 기업등록이 완료되었습니다.</h1>
          <p className="mt-3 leading-7 text-gray-600">기업정보와 문의 내용을 등록했습니다. 고객 로그인 후 등록한 계정을 이용하실 수 있습니다.</p>
          <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50 p-5">
            <h2 className="text-lg font-bold text-gray-900">정책자금 검토 방향을 확인해 보세요.</h2>
            <p className="mt-2 text-sm leading-7 text-gray-700">기본 정보와 문의 등록에는 연간 이용료가 없습니다. 기업별 심층 진단이나 맞춤 컨설팅이 필요한 경우에만 진행 범위와 비용을 별도로 안내합니다.</p>
          </div>
          <Link href="/policy-fund" className="mt-5 block rounded-xl bg-blue-700 px-5 py-3 text-center font-semibold text-white hover:bg-blue-800">정책자금 기본 정보 확인하기</Link>
          <FounderEntry className="mt-3 block rounded-xl bg-blue-50 px-5 py-3 text-center font-semibold text-blue-800 hover:bg-blue-100" />
          <Link href="/login" className="mt-3 block rounded-xl border border-gray-300 px-5 py-3 text-center font-semibold text-gray-700 hover:bg-gray-50">고객 로그인</Link>
          <a href="https://pf.kakao.com/_QxnGmX/chat" target="_blank" rel="noopener noreferrer" className="mt-3 block rounded-xl bg-[#FEE500] px-5 py-3 text-center font-semibold text-gray-900 hover:bg-yellow-300">필요한 경우 전문 상담하기</a>
        </section>
        <section className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold text-gray-900">기업별 검토에 필요한 사항</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-gray-700">
            <li>업종과 사업장 소재 지역, 개업일 및 업력</li>
            <li>자금의 용도, 필요한 시기, 매출 및 고용 현황</li>
            <li>기관별 신청요건과 우대조건, 제출서류 및 일정</li>
          </ul>
          <p className="mt-4 text-xs leading-6 text-gray-500">공고 조건은 기관별로 다르며 정책자금 선정이나 대출 실행을 보장하지 않습니다.</p>
        </section>
      </div>
    </main>
  );
}
