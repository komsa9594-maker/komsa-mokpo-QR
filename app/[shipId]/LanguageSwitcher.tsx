'use client';

import React, { useState, useEffect, useRef, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Globe, ChevronDown, Check } from 'lucide-react';
import { LANGS as LANGUAGES, LANG_COOKIE, type Lang } from '../lib/i18n';

// 직접 번역한 문구(app/lib/i18n.ts)로 화면을 바꿉니다. 구글 자동번역은 사용하지 않습니다.
export function LanguageSwitcher({ current }: { current: Lang }) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState<Lang>(current);
  const [isPending, startTransition] = useTransition();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCurrentLang(current);
    document.documentElement.lang = current;
  }, [current]);

  // 외부 클릭 시 드롭다운 닫기
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const setLanguage = (langCode: Lang) => {
    setIsOpen(false);
    if (langCode === currentLang) return;

    // 예전 구글 자동번역 쿠키가 남아 있으면 지움
    const domain = window.location.hostname;
    document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
    document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.${domain};`;

    // 선택한 언어를 1년간 기억 → 서버가 해당 언어로 화면을 다시 그림
    document.cookie = `${LANG_COOKIE}=${langCode}; path=/; max-age=31536000; samesite=lax`;
    setCurrentLang(langCode);
    startTransition(() => router.refresh());
  };

  const activeLang = LANGUAGES.find(l => l.code === currentLang) || LANGUAGES[0];

  return (
    <div ref={dropdownRef} style={{ position: 'relative', display: 'inline-block' }}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          background: 'rgba(255, 255, 255, 0.85)',
          backdropFilter: 'blur(4px)',
          border: '1px solid #e2e8f0',
          padding: '6px 12px',
          borderRadius: '20px',
          cursor: 'pointer',
          color: '#334155',
          fontSize: '0.85rem',
          fontWeight: 700,
          boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
          transition: 'all 0.2s',
          outline: 'none',
        }}
      >
        <Globe size={16} color="#0284c7" />
        <span style={{ marginRight: '2px', opacity: isPending ? 0.5 : 1 }}>{activeLang.flag} {activeLang.label}</span>
        <ChevronDown size={14} color="#94a3b8" style={{ transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
      </button>

      {isOpen && (
        <div style={{
          position: 'absolute',
          top: '115%',
          right: 0,
          width: '160px',
          maxHeight: '300px',
          overflowY: 'auto',
          background: '#ffffff',
          border: '1px solid #e2e8f0',
          borderRadius: '12px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
          zIndex: 10000,
          padding: '8px 0',
          animation: 'fadeIn 0.2s ease-out'
        }}>
          <div style={{ padding: '0 14px 6px', fontSize: '0.75rem', color: '#94a3b8', fontWeight: 800, letterSpacing: '-0.5px' }}>
            Language / 언어 선택
          </div>
          {LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              onClick={() => setLanguage(lang.code)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 14px',
                background: currentLang === lang.code ? '#f0f9ff' : 'transparent',
                border: 'none',
                cursor: 'pointer',
                textAlign: 'left',
                fontSize: '0.9rem',
                color: currentLang === lang.code ? '#0284c7' : '#334155',
                fontWeight: currentLang === lang.code ? 800 : 500,
                transition: 'background 0.15s'
              }}
              onMouseEnter={(e) => {
                if (currentLang !== lang.code) e.currentTarget.style.background = '#f8fafc';
              }}
              onMouseLeave={(e) => {
                if (currentLang !== lang.code) e.currentTarget.style.background = 'transparent';
              }}
            >
              <span>{lang.flag} {lang.label}</span>
              {currentLang === lang.code && <Check size={16} strokeWidth={3} />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
