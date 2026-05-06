// Created: 2026-05-06 12:58:00
"use client";

import { useParams } from "next/navigation";
import { notFound } from "next/navigation";
import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Wallet,
  MapPin,
  TreePine,
  Calendar,
  Wifi,
  ThumbsUp,
  ThumbsDown,
  DollarSign,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import citiesData from "@/data/cities.json";
import type { City } from "@/types";

type StringCityKey = "cost" | "internet" | "region" | "budget" | "environment" | "bestSeason";

const INFO_ITEMS: { key: StringCityKey; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: "cost", label: "월 비용", icon: Wallet },
  { key: "internet", label: "인터넷 속도", icon: Wifi },
  { key: "region", label: "지역", icon: MapPin },
  { key: "budget", label: "예산", icon: DollarSign },
  { key: "environment", label: "환경", icon: TreePine },
  { key: "bestSeason", label: "최고 계절", icon: Calendar },
];

const SCORE_LABELS: Record<keyof City["scores"], string> = {
  livingCost: "생활비",
  internet: "인터넷",
  workEnvironment: "작업환경",
  transportation: "교통",
  english: "영어",
  safety: "안전",
  culture: "문화",
  community: "커뮤니티",
};

export default function CityDetailPage() {
  const params = useParams();
  const id = Number(params.id);
  const city = citiesData.find((c) => c.id === id) as City | undefined;

  const [userChoice, setUserChoice] = useState<"like" | "dislike" | null>(null);
  const [currentLikes, setCurrentLikes] = useState(city?.likes ?? 0);
  const [currentDislikes, setCurrentDislikes] = useState(city?.dislikes ?? 0);

  const cityId = city?.id;
  useEffect(() => {
    if (cityId === undefined) return;
    const savedChoice = localStorage.getItem(`city-${cityId}-choice`);
    if (savedChoice === "like" || savedChoice === "dislike") {
      setUserChoice(savedChoice);
    }
  }, [cityId]);

  if (!city) notFound();

  const handleLike = () => {
    if (userChoice === "like") {
      setUserChoice(null);
      setCurrentLikes((prev) => prev - 1);
      localStorage.removeItem(`city-${city.id}-choice`);
    } else if (userChoice === "dislike") {
      setUserChoice("like");
      setCurrentLikes((prev) => prev + 1);
      setCurrentDislikes((prev) => prev - 1);
      localStorage.setItem(`city-${city.id}-choice`, "like");
    } else {
      setUserChoice("like");
      setCurrentLikes((prev) => prev + 1);
      localStorage.setItem(`city-${city.id}-choice`, "like");
    }
  };

  const handleDislike = () => {
    if (userChoice === "dislike") {
      setUserChoice(null);
      setCurrentDislikes((prev) => prev - 1);
      localStorage.removeItem(`city-${city.id}-choice`);
    } else if (userChoice === "like") {
      setUserChoice("dislike");
      setCurrentDislikes((prev) => prev + 1);
      setCurrentLikes((prev) => prev - 1);
      localStorage.setItem(`city-${city.id}-choice`, "dislike");
    } else {
      setUserChoice("dislike");
      setCurrentDislikes((prev) => prev + 1);
      localStorage.setItem(`city-${city.id}-choice`, "dislike");
    }
  };

  return (
    <main className="container py-8 max-w-3xl mx-auto">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 text-sm transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        목록으로
      </Link>

      <div className="aspect-[16/6] relative bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl mb-6 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-5xl font-bold text-white">{city.name}</h1>
        </div>
        <div className="absolute bottom-4 left-6">
          <p className="text-white/90 font-medium">{city.tagline}</p>
        </div>
      </div>

      <div className="flex gap-3 mb-8">
        <Button variant={userChoice === "like" ? "default" : "outline"} onClick={handleLike}>
          <ThumbsUp className={`w-4 h-4 mr-2 ${userChoice === "like" ? "fill-current" : ""}`} />
          {currentLikes}
        </Button>
        <Button variant={userChoice === "dislike" ? "default" : "outline"} onClick={handleDislike}>
          <ThumbsDown className={`w-4 h-4 mr-2 ${userChoice === "dislike" ? "fill-current" : ""}`} />
          {currentDislikes}
        </Button>
      </div>

      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-4">기본 정보</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {INFO_ITEMS.map(({ key, label, icon: Icon }) => (
            <div key={key} className="rounded-lg border p-4">
              <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
                <Icon className="w-4 h-4" />
                {label}
              </div>
              <p className="font-semibold">{city[key]}</p>
            </div>
          ))}
        </div>
      </section>

      {city.description && (
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-3">소개</h2>
          <p className="text-muted-foreground leading-relaxed">{city.description}</p>
        </section>
      )}

      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-3">특징</h2>
        <div className="flex flex-wrap gap-2">
          {city.badges.map((badge) => (
            <Badge key={badge} variant="secondary">
              {badge}
            </Badge>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">도시 점수</h2>
        <div className="space-y-4">
          {(Object.entries(SCORE_LABELS) as [keyof City["scores"], string][]).map(([key, label]) => {
            const score = city.scores[key];
            return (
              <div key={key}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span>{label}</span>
                  <span className="text-muted-foreground">{score} / 5</span>
                </div>
                <Progress value={(score / 5) * 100} />
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
