"use client";

import { ConversionResult as ConversionResultType, VIETNAMESE_DAY_NAMES } from "@/lib/lunar";
import { Button } from "@/components/ui/button";
import { Copy, Share2 } from "lucide-react";
import { useState } from "react";

interface ConversionResultProps {
  result: ConversionResultType;
  mode: "s2l" | "l2s";
  shareUrl: string;
}

export function ConversionResult({ result, mode, shareUrl }: ConversionResultProps) {
  const [copied, setCopied] = useState(false);

  const formatSolarDate = (date: Date) => {
    const dayName = VIETNAMESE_DAY_NAMES[date.getDay()];
    const day = date.getDate().toString().padStart(2, "0");
    const month = (date.getMonth() + 1).toString().padStart(2, "0");
    const year = date.getFullYear();
    return `${dayName}, ${day}/${month}/${year}`;
  };

  const formatLunarDate = () => {
    const { lunar, leapMonthInfo } = result;
    const monthStr = leapMonthInfo || `Tháng ${lunar.month}`;
    return `${lunar.day} ${monthStr} Năm ${lunar.year}`;
  };

  const handleCopy = async () => {
    const text = mode === "s2l"
      ? `Âm lịch: ${formatLunarDate()}\nCan chi: ${result.canChi.year}`
      : `Dương lịch: ${formatSolarDate(result.solar)}`;

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Đổi ngày âm dương",
          url: shareUrl,
        });
      } catch {
        // User cancelled or error
      }
    } else {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const solarDate = result.solar;
  const lunarDate = result.lunar;

  return (
    <div className="flex flex-col gap-4 p-4 rounded-xl border border-border bg-card">
      {/* Main Result */}
      <div className="space-y-2">
        {mode === "s2l" ? (
          <>
            <div className="text-sm text-muted-foreground">Âm lịch</div>
            <div className="text-xl font-semibold">{formatLunarDate()}</div>
          </>
        ) : (
          <>
            <div className="text-sm text-muted-foreground">Dương lịch</div>
            <div className="text-xl font-semibold">{formatSolarDate(solarDate)}</div>
          </>
        )}
      </div>

      {/* Can Chi Info */}
      <div className="grid grid-cols-3 gap-2 pt-2 border-t">
        <div className="text-center">
          <div className="text-xs text-muted-foreground">Can Chi Ngày</div>
          <div className="text-sm font-medium">{result.canChi.day}</div>
        </div>
        <div className="text-center">
          <div className="text-xs text-muted-foreground">Can Chi Tháng</div>
          <div className="text-sm font-medium">{result.canChi.month}</div>
        </div>
        <div className="text-center">
          <div className="text-xs text-muted-foreground">Can Chi Năm</div>
          <div className="text-sm font-medium">{result.canChi.year}</div>
        </div>
      </div>

      {/* Additional Info */}
      {result.leapMonthInfo && (
        <div className="text-sm text-amber-600 font-medium">
          {result.leapMonthInfo}
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-2 pt-2 border-t">
        <Button variant="outline" size="sm" onClick={handleCopy}>
          <Copy className="w-4 h-4 mr-1" />
          {copied ? "Đã copy!" : "Copy"}
        </Button>
        <Button variant="outline" size="sm" onClick={handleShare}>
          <Share2 className="w-4 h-4 mr-1" />
          Chia sẻ
        </Button>
      </div>
    </div>
  );
}
