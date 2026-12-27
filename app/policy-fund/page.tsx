import type { Metadata } from "next";
import FounderEntry from "@/app/components/FounderEntry";

export const metadata: Metadata = {
  title: "정책자금 운전자금 정보·무료 문의 | (주)다온지원센터",
  description: "정책자금 검토 방향과 신청 준비사항, 기업정보 및 문의 무료 등록을 제공합니다. 전문 컨설팅은 별도 협의합니다.",
};

const steps = [
  { number: "01", title: "기업정보·문의 무료 등록", description: "기업 기본정보와 필요한 자금·궁금한 사항을 무료로 등록합니다." },
  { number: "02", title: "검토 방향 확인", description: "기업의 조건에 따라 확인할 공고와 신청 준비사항을 살펴봅니다." },
  { number: "03", title: "필요한 경우 전문 상담", description: "심층 진단이나 자료 검토가 필요한 경우 별도로 상담합니다." },
  { number: "04", title: "진행 범위 협의", description: "전문 업무의 범위와 비용은 사전에 협의합니다." },
];
const included = [
  "정책자금 검토에 필요한 기본 정보",
  "업종·지역·업력·고용 등 확인 항목 안내",
  "기업정보와 자금 수요 무료 등록",
  "정책자금·기업지원사업 문의 접수",
  "필요한 경우 전문 상담 신청",
];

export default function PolicyFundLandingPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <header className="border-b border-slate-100">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="/policy-fund" className="text-lg font-extrabold tracking-tight">
            다온지원센터
          </a>
          <nav className="flex items-center gap-4 text-sm font-semibold">
            <a href="/small-business" className="text-slate-600 transition hover:text-emerald-700">
              소상공인 경영·마케팅
            </a>
            <a href="/login" className="text-slate-600 hover:text-blue-700">
              기존 고객 로그인
            </a>
          </nav>
        </div>
      </header>

      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-800/50 via-slate-950 to-slate-950" />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="inline-flex rounded-full border border-blue-300/30 bg-blue-400/10 px-4 py-2 text-sm font-semibold text-blue-200">
              운전자금 신청 전, 기업 상황부터 점검하세요
            </p>
            <h1 className="mt-7 max-w-3xl text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              우리 회사에 맞는
              <br />
              <span className="text-blue-300">정책자금 검토 방향</span>을
              <br />
              먼저 확인하십시오.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              기업 상황에 맞는 정책자금 검토 방향과 신청 준비사항을 확인하고 무료로 문의할 수 있습니다.
              기업별 심층 진단·보고서·전문 컨설팅은 필요한 경우 별도로 상담합니다.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 text-sm text-slate-200">
              <span className="rounded-full border border-white/15 px-3 py-2">전문 상담</span>
              <span className="rounded-full border border-white/15 px-3 py-2">무료 기업정보 등록</span>
              <span className="rounded-full border border-white/15 px-3 py-2">지역별 운전자금 검토</span>
              <span className="rounded-full border border-white/15 px-3 py-2">신청 준비사항</span>
              <span className="rounded-full border border-blue-300/40 bg-blue-400/15 px-3 py-2 font-semibold text-blue-100">연간 이용료 없음</span>
            </div>
            <a
              href="/diagnosis"
              className="mt-9 inline-flex w-full items-center justify-center rounded-xl bg-blue-500 px-7 py-4 text-base font-bold text-white shadow-lg shadow-blue-950/30 transition hover:bg-blue-400 sm:w-auto"
            >
              무료 기업정보 등록 및 문의 <span className="ml-3" aria-hidden="true">→</span>
            </a>
            <p className="mt-3 text-xs leading-6 text-slate-400">
              기본 정보와 문의 등록은 무료이며 정책자금 선정이나 대출 실행을 보장하지 않습니다.
            </p>
            <FounderEntry className="mt-5 inline-flex rounded-xl bg-blue-50 px-5 py-3 font-bold text-blue-900 hover:bg-white" />
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <a
                href="https://pf.kakao.com/_QxnGmX"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-xl bg-[#FEE500] px-5 py-3.5 text-sm font-bold text-slate-900 transition hover:bg-yellow-300"
              >
                카카오톡 채널 방문하기
              </a>
              <a
                href="https://pf.kakao.com/_QxnGmX/chat"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-xl border border-white/25 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
              >
                카카오톡으로 상담하기
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-6 shadow-2xl backdrop-blur sm:p-8">
            <p className="text-sm font-semibold text-blue-200">정책자금 기본 이용 안내</p>
            <div className="mt-4 flex items-end gap-2">
              <span className="text-5xl font-black tracking-tight">무료</span>
            </div>
            <p className="mt-2 text-sm text-slate-300">기업정보 등록 및 문의 · 연간 이용료 없음</p>
            <div className="mt-4 rounded-xl border border-blue-300/30 bg-blue-400/10 px-4 py-3">
              <p className="text-sm font-bold text-blue-100">별도 전문 컨설팅은 사전 협의와 동의 후 진행합니다.</p>
            </div>
            <div className="my-6 h-px bg-white/10" />
            <ul className="space-y-4">
              {included.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-6 text-slate-100">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-400/20 text-xs font-bold text-blue-200">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <a href="/diagnosis" className="mt-8 block rounded-xl bg-white px-5 py-3.5 text-center font-bold text-slate-900 transition hover:bg-blue-50">
              무료 등록 및 문의 시작하기
            </a>
          </div>
        </div>
      </section>

      <section className="border-b border-emerald-100 bg-emerald-50/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div>
            <p className="text-sm font-bold text-emerald-800">정책자금 외 소상공인 경영·마케팅 상담도 가능합니다.</p>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              고용지원금, 절세 검토, 상권 분석, 온라인 홍보 등 우리 가게에 필요한 지원을 확인해 보세요.
            </p>
          </div>
          <a
            href="#small-business-service"
            className="inline-flex shrink-0 items-center justify-center rounded-lg border border-emerald-700 px-5 py-3 text-sm font-bold text-emerald-800 transition hover:bg-emerald-100"
          >
            소상공인 경영·마케팅 서비스 확인하기 ↓
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-700">Why diagnosis first</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            신청부터 서두르기보다,
            <br className="hidden sm:block" /> 먼저 확인해야 할 것이 있습니다.
          </h2>
          <p className="mt-5 leading-7 text-slate-600">
            정책자금은 기업의 업력, 업종, 매출, 재무상태, 고용 현황과 자금 목적 등에 따라 검토 방향이 달라질 수 있습니다.
            한 가지 기준만으로 가능 여부를 단정하기보다 기업자료를 함께 살펴보는 것이 중요합니다.
          </p>
        </div>
        <div className="mt-9 grid gap-4 sm:grid-cols-3">
          {[
            { n: "01", title: "기업 상황 확인", body: "업종·지역·업력·고용 등 검토에 필요한 사항부터 확인합니다." },
            { n: "02", title: "검토 방향 정리", body: "확인할 정책자금 유형과 신청 전 점검할 항목을 살펴봅니다." },
            { n: "03", title: "전문가 검토", body: "심층 검토가 필요한 경우 전문 상담을 통해 별도 진행 범위를 정합니다." },
          ].map((item) => (
            <article key={item.n} className="rounded-2xl border border-slate-200 p-6">
              <p className="text-sm font-bold text-blue-700">{item.n}</p>
              <h3 className="mt-4 text-xl font-bold">{item.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-700">Process</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">진행 절차</h2>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <article key={step.number} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
                <p className="text-sm font-extrabold text-blue-700">{step.number}</p>
                <h3 className="mt-4 text-lg font-bold">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{step.description}</p>
              </article>
            ))}
          </div>
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <h3 className="text-lg font-bold">준비 가능한 자료</h3>
            <p className="mt-3 leading-7 text-slate-600">
              전문 상담 시 필요한 경우 사업자등록증, 재무제표, 4대 사회보험 관련 자료 등을 별도로 요청받을 수 있습니다. 무료 문의 단계에서는 원본 서류 제출이 필요하지 않습니다.
              자료의 종류와 추가 확인사항은 기업 상황에 따라 달라질 수 있습니다.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-700">FREE ACCESS</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">비용 부담 없이 시작하는 기업지원사업 문의</h2>
            <p className="mt-4 leading-7 text-slate-600">
              기본 정보 확인과 기업정보·문의 등록에는 연간 이용료를 받지 않습니다.
              상세 기업진단, 전문가 보고서 및 맞춤 컨설팅이 필요한 경우 요청 범위에 따라 별도 협의합니다.
            </p>
          </div>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { n: "01", title: "기업 현황 확인", body: "업력·업종·지역·매출 등 기업의 기본 조건을 등록합니다." },
              { n: "02", title: "지역별 운전자금 검토", body: "기업의 상황과 지역 요건에 따라 확인할 정책자금 유형을 살펴봅니다." },
              { n: "03", title: "신청 자격 및 조건 안내", body: "공식 공고의 주요 신청 자격과 조건에서 확인할 사항을 살펴봅니다." },
              { n: "04", title: "신청 가이드 제공", body: "신청 절차와 준비서류, 유의사항 등 기본 준비 항목을 확인합니다." },
              { n: "05", title: "전문가 심층 진단", body: "기업별 심층 진단보고서 및 전문가 검토는 필요 시 별도로 상담합니다." },
              { n: "06", title: "추가 문의", body: "신규 공고나 기업 상황이 달라지면 필요한 내용을 다시 문의하실 수 있습니다." },
            ].map((item) => (
              <article key={item.n} className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <p className="text-sm font-bold text-blue-700">{item.n}</p>
                <h3 className="mt-3 text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.body}</p>
              </article>
            ))}
          </div>
          <div className="mt-7 rounded-2xl border border-blue-100 bg-blue-50 p-5 sm:p-6">
            <p className="font-bold text-slate-900">서비스 이용 안내</p>
            <p className="mt-2 text-sm leading-6 text-slate-700">
              기본 정보·기업정보 등록·문의는 무료입니다. 기존 유료 고객의 이용기간과 약정된 혜택은 그대로 유지되며, 별도 전문 컨설팅은 업무 범위와 비용을 사전에 안내합니다.
            </p>
          </div>
          <p className="mt-5 text-xs leading-6 text-slate-500">
            ※ 기업별 상세 진단 결과는 제출자료에 기반한 검토 의견이며, 정책자금 승인이나 지원을 보장하지 않습니다. 실제 신청과 최종 제출은 사업자가 해당 기관의 절차에 따라 진행하며, 최종 지원 여부와 조건은 기관의 심사에 따라 결정됩니다.
          </p>
        </div>
      </section>

      <section className="border-t border-slate-100 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-18">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-700">DAON BUSINESS CONSULTING</p>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
              다온지원센터 전문 컨설팅 분야
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              다온지원센터는 정책자금 운전자금 매칭 외에도 기업의 성장 단계와 경영 상황에 필요한 다양한 전문 컨설팅을 수행합니다.
              아래 업무는 기본 무료 문의 서비스와 별도로 운영되며, 업무별 범위와 비용은 개별 협의 및 계약에 따라 진행됩니다.
            </p>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "기업 인증 및 연구소",
                body: "여성기업·장애인기업·청년기업·사회적기업, 메인비즈·이노비즈 및 기업부설연구소 관련 인증 컨설팅",
                image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=85",
                alt: "기업 자료를 검토하는 사무실 회의",
              },
              {
                title: "세무·절세 및 법인전환",
                body: "법인세·종합소득세 관련 절세 검토, 법인전환 및 기업 재무구조 개선 컨설팅",
                image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=85",
                alt: "세무 및 재무자료와 계산기",
              },
              {
                title: "고용지원금·홍보지원사업",
                body: "기업의 고용 현황에 맞는 고용지원 제도와 기업 홍보·마케팅 관련 지원사업 검토",
                image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=85",
                alt: "기업 구성원들의 협업 회의",
              },
              {
                title: "시설자금·공장 인수",
                body: "공장 및 생산시설 인수·확장 계획, 시설투자에 필요한 자금조달 방안 검토",
                image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=85",
                alt: "산업 현장에서 설비를 점검하는 작업자",
              },
              {
                title: "R&D·기술사업화",
                body: "연구개발 과제 기획, 정부 R&D 및 기술사업화 지원사업 관련 컨설팅",
                image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=900&q=85",
                alt: "연구실에서 실험을 진행하는 연구원",
              },
              {
                title: "기업 성장 및 경영 컨설팅",
                body: "기업 상황과 성장 단계에 맞춘 경영 개선, 자금·인력·사업 운영 관련 전문 컨설팅",
                image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85",
                alt: "현대적인 기업 사무공간",
              },
            ].map((item) => (
              <article key={item.title} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="h-44 overflow-hidden bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="h-full w-full object-cover transition duration-300 hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.body}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-6 text-xs leading-6 text-slate-500">
            ※ 위 전문 컨설팅은 기본 무료 서비스에 포함되지 않는 별도 업무입니다. 정책자금 및 지원사업의 적용 여부와 요건은 기관별 공고·평가기준에 따라 달라집니다.
          </p>
        </div>
      </section>

      <section id="small-business-service" className="border-t border-slate-100 bg-emerald-50">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-12 sm:px-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">FOR SMALL BUSINESS</p>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
              소상공인 경영·마케팅 진단도 상담할 수 있습니다.
            </h2>
            <p className="mt-3 leading-7 text-slate-600">
              고용지원금, 절세 검토, 상권 분석과 온라인 홍보 등 점포 운영에 필요한 지원 방향을 별도로 안내합니다.
              전문 상담 후 진행 범위와 비용을 별도로 안내합니다.
            </p>
          </div>
          <a
            href="/small-business"
            className="inline-flex shrink-0 items-center justify-center rounded-xl bg-emerald-700 px-6 py-4 font-bold text-white transition hover:bg-emerald-800"
          >
            소상공인 서비스 확인하기 →
          </a>
        </div>
      </section>

      <section className="bg-blue-700 text-white">
        <div className="mx-auto max-w-5xl px-5 py-14 text-center sm:px-8 sm:py-16">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            정책자금 신청 전,
            <br className="sm:hidden" /> 우리 회사 자료부터 점검하세요.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-blue-100">
            기업 상황에 맞는 운전자금 검토 방향을 확인하고 무료로 문의할 수 있습니다.
          </p>
          <a href="/diagnosis" className="mt-8 inline-flex w-full items-center justify-center rounded-xl bg-white px-7 py-4 font-bold text-blue-800 transition hover:bg-blue-50 sm:w-auto">
            무료 기업정보 등록 및 문의 →
          </a>
          <p className="mt-4 text-xs text-blue-100">연간 이용료 없음 · 전문 컨설팅 별도 협의 · 승인 보장 아님</p>
        </div>
      </section>

      <footer className="border-t border-slate-200 px-5 py-8 text-center text-xs leading-6 text-slate-500">
        <p className="font-semibold text-slate-700">(주)다온지원센터</p>
        <p className="mt-1">정책자금 진단은 제출자료에 기반한 검토 서비스이며, 최종 지원 여부와 조건은 해당 기관의 심사에 따라 결정됩니다.</p>
        <p className="mt-3">© 다온지원센터. All rights reserved.</p>
      </footer>
    </main>
  );
}
