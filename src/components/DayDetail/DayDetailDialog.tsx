"use client";

import { useState } from "react";
import { formatDateKey, gregorianToLunar } from "@/lib/lunar";
import { getHolidayName } from "@/data/holidays";
import { getLuckyHours, countLuckyHours, LuckyHour } from "@/lib/lucky-hours";
import { useStorage } from "@/hooks/useStorage";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, Sun, Moon, StickyNote, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface DayDetailDialogProps {
  date: Date | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function DayDetailDialog({ date, open, onOpenChange }: DayDetailDialogProps) {
  const { saveNote, getNote, deleteNote } = useStorage();
  const [noteContent, setNoteContent] = useState("");

  if (!date) return null;

  const lunar = gregorianToLunar(date);
  const holiday = getHolidayName(lunar.lunarDate.month, lunar.lunarDate.day);
  const luckyHours = getLuckyHours(date);
  const luckyCount = countLuckyHours(luckyHours);
  const existingNote = getNote(date);

  const handleSaveNote = () => {
    if (noteContent.trim()) {
      saveNote(date, noteContent.trim());
      setNoteContent("");
    }
  };

  const handleDeleteNote = () => {
    deleteNote(date);
    setNoteContent("");
  };

  const formatDisplayDate = (d: Date) => {
    return d.toLocaleDateString("vi-VN", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl">{formatDisplayDate(date)}</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Lunar Date Section */}
          <div className="flex items-start gap-3 p-4 bg-muted rounded-lg">
            <Moon className="h-5 w-5 mt-0.5 text-primary" />
            <div>
              <div className="font-semibold">
                Âm lịch: {lunar.lunarDate.day}/{lunar.lunarDate.month}
                {lunar.lunarDate.isLeapMonth && (
                  <Badge variant="secondary" className="ml-2">Nhuận</Badge>
                )}
              </div>
              <div className="text-sm text-muted-foreground">
                Năm {lunar.lunarYearName}
              </div>
            </div>
          </div>

          {/* Holiday Section */}
          {holiday && (
            <div className="flex items-start gap-3 p-4 bg-red-50 rounded-lg border border-red-200">
              <Sun className="h-5 w-5 mt-0.5 text-red-600" />
              <div>
                <div className="font-semibold text-red-700">{holiday}</div>
              </div>
            </div>
          )}

          {/* Lucky Hours Section */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              <h3 className="font-semibold">Giờ hoàng đạo / hắc đạo</h3>
            </div>
            <div className="text-sm text-muted-foreground">
              {luckyCount.auspicious} giờ hoàng đạo, {luckyCount.inauspicious} giờ hắc đạo
            </div>
            <div className="grid grid-cols-4 gap-2">
              {luckyHours.map((hour: LuckyHour, index: number) => (
                <div
                  key={index}
                  className={cn(
                    "p-2 rounded text-center text-sm",
                    hour.isAuspicious
                      ? "bg-yellow-100 text-yellow-800 border border-yellow-300"
                      : "bg-gray-100 text-gray-600 border border-gray-200"
                  )}
                >
                  {hour.hour}
                </div>
              ))}
            </div>
          </div>

          {/* Notes Section */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <StickyNote className="h-5 w-5" />
              <h3 className="font-semibold">Ghi chú</h3>
            </div>
            {existingNote ? (
              <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                <p className="whitespace-pre-wrap text-sm">{existingNote.content}</p>
                <div className="flex justify-end mt-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleDeleteNote}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4 mr-1" />
                    Xóa
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <Textarea
                  value={noteContent}
                  onChange={(e) => setNoteContent(e.target.value)}
                  placeholder="Thêm ghi chú cho ngày này..."
                  rows={3}
                />
                <Button
                  onClick={handleSaveNote}
                  disabled={!noteContent.trim()}
                  className="w-full"
                >
                  Lưu ghi chú
                </Button>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
