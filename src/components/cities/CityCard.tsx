// Created: 2026-05-06 10:18:23
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ThumbsUp, ThumbsDown, MapPin, Wallet, TreePine, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { City } from "@/types";

interface CityCardProps {
  city: City;
}

export default function CityCard({ city }: CityCardProps) {
  const [userChoice, setUserChoice] = useState<'like' | 'dislike' | null>(null);
  const [currentLikes, setCurrentLikes] = useState(city.likes);
  const [currentDislikes, setCurrentDislikes] = useState(city.dislikes);

  useEffect(() => {
    const savedChoice = localStorage.getItem(`city-${city.id}-choice`);
    if (savedChoice === 'like' || savedChoice === 'dislike') {
      setUserChoice(savedChoice);
    }
  }, [city.id]);

  const handleLike = () => {
    if (userChoice === 'like') {
      setUserChoice(null);
      setCurrentLikes(prev => prev - 1);
      localStorage.removeItem(`city-${city.id}-choice`);
    } else if (userChoice === 'dislike') {
      setUserChoice('like');
      setCurrentLikes(prev => prev + 1);
      setCurrentDislikes(prev => prev - 1);
      localStorage.setItem(`city-${city.id}-choice`, 'like');
    } else {
      setUserChoice('like');
      setCurrentLikes(prev => prev + 1);
      localStorage.setItem(`city-${city.id}-choice`, 'like');
    }
  };

  const handleDislike = () => {
    if (userChoice === 'dislike') {
      setUserChoice(null);
      setCurrentDislikes(prev => prev - 1);
      localStorage.removeItem(`city-${city.id}-choice`);
    } else if (userChoice === 'like') {
      setUserChoice('dislike');
      setCurrentDislikes(prev => prev + 1);
      setCurrentLikes(prev => prev - 1);
      localStorage.setItem(`city-${city.id}-choice`, 'dislike');
    } else {
      setUserChoice('dislike');
      setCurrentDislikes(prev => prev + 1);
      localStorage.setItem(`city-${city.id}-choice`, 'dislike');
    }
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      {/* City Image */}
      <Link href={`/cities/${city.id}`}>
        <div className="aspect-[4/3] relative bg-gradient-to-br from-blue-400 to-blue-600 cursor-pointer hover:opacity-90 transition-opacity">
          <div className="absolute inset-0 flex items-center justify-center">
            <h3 className="text-4xl font-bold text-white">{city.name}</h3>
          </div>
          <div className="absolute bottom-4 left-4">
            <p className="text-white/90 text-sm font-medium">{city.tagline}</p>
          </div>
        </div>
      </Link>

      <CardHeader className="pb-3">
        <div className="flex w-full justify-between items-center">
          <Button
            variant="ghost"
            size="sm"
            className="h-8 px-2"
            onClick={handleLike}
          >
            <ThumbsUp className={`w-4 h-4 mr-1 ${userChoice === 'like' ? 'text-red-500 fill-red-500' : ''}`} />
            {currentLikes}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="h-8 px-2"
            onClick={handleDislike}
          >
            {currentDislikes}
            <ThumbsDown className={`w-4 h-4 ml-1 ${userChoice === 'dislike' ? 'text-gray-500 fill-gray-500' : ''}`} />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        <div className="space-y-3">
          <div className="flex justify-between items-center text-sm">
            <span className="text-muted-foreground flex items-center gap-2">
              <Wallet className="w-4 h-4" />
              예산
            </span>
            <span className="font-medium">{city.budget}</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-muted-foreground flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              지역
            </span>
            <span className="font-medium">{city.region}</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-muted-foreground flex items-center gap-2">
              <TreePine className="w-4 h-4" />
              환경
            </span>
            <span className="font-medium">{city.environment}</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-muted-foreground flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              최고 계절
            </span>
            <span className="font-medium">{city.bestSeason}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
