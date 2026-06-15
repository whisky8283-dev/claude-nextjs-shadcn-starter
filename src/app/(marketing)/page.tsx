import Link from "next/link";
import {
  ArrowRight,
  Zap,
  Shield,
  Layers,
  Smartphone,
  Package,
  Palette,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    icon: Zap,
    title: "빠른 개발",
    description: "검증된 컴포넌트로 즉시 개발 시작",
  },
  {
    icon: Shield,
    title: "타입 안전",
    description: "TypeScript + Zod로 완벽한 타입 안전성",
  },
  {
    icon: Layers,
    title: "확장 가능",
    description: "모듈식 구조로 팀 단위 확장 용이",
  },
  {
    icon: Palette,
    title: "다크모드",
    description: "next-themes 기반 시스템 테마 지원",
  },
  {
    icon: Package,
    title: "컴포넌트",
    description: "shadcn/ui radix-nova 스타일",
  },
  {
    icon: Smartphone,
    title: "반응형",
    description: "모바일 퍼스트 디자인",
  },
];

export default function LandingPage() {
  return (
    <>
      {/* Hero */}
      <section className="container mx-auto max-w-screen-xl px-4 py-24 md:py-32 text-center">
        <Badge variant="secondary" className="mb-6">
          Next.js 15 + shadcn/ui
        </Badge>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
          웹 개발을 위한<br />
          <span className="text-primary">최고의 스타터킷</span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
          App Router, Tailwind CSS v4, shadcn/ui가 통합된 프로덕션 준비 완료
          스타터킷. 바로 시작하세요.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" asChild>
            <Link href="/dashboard">
              시작하기 <ArrowRight className="ml-2 size-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="https://github.com" target="_blank" rel="noopener noreferrer">
              GitHub
            </Link>
          </Button>
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="container mx-auto max-w-screen-xl px-4 py-16 md:py-24"
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            핵심 기능
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            다양한 기능과 도구가 포함되어 있어 개발을 빠르고 효율적으로 진행할 수 있습니다.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <Card key={feature.title}>
              <CardHeader>
                <feature.icon className="size-8 mb-2 text-primary" />
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section
        id="pricing"
        className="container mx-auto max-w-screen-xl px-4 py-16 md:py-24"
      >
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            완전히 무료
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            이 스타터킷은 완전히 오픈소스이며 무료로 사용할 수 있습니다.
            자신의 프로젝트에 맞게 커스터마이징하세요.
          </p>
          <Button size="lg" asChild>
            <Link href="https://github.com" target="_blank" rel="noopener noreferrer">
              GitHub에서 보기
            </Link>
          </Button>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto max-w-screen-xl px-4 py-16 md:py-24 bg-muted rounded-lg text-center">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">
          지금 바로 시작하세요
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
          몇 분 안에 새로운 프로젝트를 시작할 수 있습니다.
        </p>
        <Button size="lg" asChild>
          <Link href="/dashboard">대시보드 열기</Link>
        </Button>
      </section>
    </>
  );
}
