// 🌐 직접 번역한 다국어 문구 사전 (구글 자동번역 대체)
// 문구를 고치려면 아래 DICT에서 해당 키의 언어별 값을 수정하면 됩니다.

export const LANGS = [
  { code: 'ko', label: '한국어', flag: '🇰🇷', locale: 'ko-KR' },
  { code: 'en', label: 'English', flag: '🇺🇸', locale: 'en-US' },
  { code: 'zh-CN', label: '中文(简体)', flag: '🇨🇳', locale: 'zh-CN' },
  { code: 'ja', label: '日本語', flag: '🇯🇵', locale: 'ja-JP' },
  { code: 'vi', label: 'Tiếng Việt', flag: '🇻🇳', locale: 'vi-VN' },
  { code: 'ru', label: 'Русский', flag: '🇷🇺', locale: 'ru-RU' },
] as const;

export type Lang = (typeof LANGS)[number]['code'];
export const LANG_COOKIE = 'lang';

type Entry = Record<Lang, string>;

export function isLang(v: unknown): v is Lang {
  return typeof v === 'string' && LANGS.some(l => l.code === v);
}

export function localeOf(lang: Lang): string {
  return LANGS.find(l => l.code === lang)?.locale || 'ko-KR';
}

/** 쿠키 값 → 언어. 쿠키가 없으면 휴대폰 언어 설정(Accept-Language)으로 추정, 그 외 한국어 */
export function resolveLang(cookieValue?: string | null, acceptLanguage?: string | null): Lang {
  if (isLang(cookieValue)) return cookieValue;
  if (acceptLanguage) {
    const prefs = acceptLanguage.split(',').map(p => p.split(';')[0].trim().toLowerCase());
    for (const p of prefs) {
      if (p.startsWith('ko')) return 'ko';
      if (p.startsWith('en')) return 'en';
      if (p.startsWith('zh')) return 'zh-CN';
      if (p.startsWith('ja')) return 'ja';
      if (p.startsWith('vi')) return 'vi';
      if (p.startsWith('ru')) return 'ru';
    }
  }
  return 'ko';
}

const DICT = {
  // ── 운항 현황 ──
  live: { ko: '● 실시간 연동 중', en: '● Live updates', 'zh-CN': '● 实时同步中', ja: '● リアルタイム連動中', vi: '● Cập nhật trực tiếp', ru: '● Данные в реальном времени' },
  updated: { ko: '{time} 업데이트', en: 'Updated {time}', 'zh-CN': '{time} 更新', ja: '{time} 更新', vi: 'Cập nhật {time}', ru: 'Обновлено {time}' },
  moreSchedules: { ko: '나머지 {n}개 스케줄 더보기 ▼', en: 'Show {n} more sailings ▼', 'zh-CN': '查看其余 {n} 个航次 ▼', ja: '残り{n}便を表示 ▼', vi: 'Xem thêm {n} chuyến ▼', ru: 'Ещё рейсов: {n} ▼' },
  reason: { ko: '⚠️ 사유: {r}', en: '⚠️ Reason: {r}', 'zh-CN': '⚠️ 原因：{r}', ja: '⚠️ 理由：{r}', vi: '⚠️ Lý do: {r}', ru: '⚠️ Причина: {r}' },
  bandTitle: { ko: '📢 실시간 운항동태 (네이버 밴드)', en: '📢 Live Ferry Updates (Naver Band)', 'zh-CN': '📢 实时运航动态（Naver Band）', ja: '📢 リアルタイム運航状況（NAVER BAND）', vi: '📢 Tình hình chạy tàu (Naver Band)', ru: '📢 Рейсы онлайн (Naver Band)' },
  bandDesc: { ko: '목포 여객선 운항정보를 가장 빠르게 확인하세요', en: 'The fastest way to check Mokpo ferry operations', 'zh-CN': '最快了解木浦客轮运航信息', ja: '木浦の旅客船運航情報をいち早く確認', vi: 'Xem nhanh nhất thông tin tàu khách Mokpo', ru: 'Самая свежая информация о паромах Мокпо' },

  // ── 운항 상태 ──
  stReady: { ko: '정보 준비 중', en: 'Info pending', 'zh-CN': '信息准备中', ja: '情報準備中', vi: 'Đang cập nhật', ru: 'Нет данных' },
  stNormal: { ko: '정상 운항', en: 'Normal service', 'zh-CN': '正常运航', ja: '通常運航', vi: 'Hoạt động bình thường', ru: 'Рейсы по графику' },
  stNoService: { ko: '비운항', en: 'Not operating', 'zh-CN': '停航', ja: '運休', vi: 'Không chạy', ru: 'Не выполняется' },
  stControl: { ko: '운항 통제', en: 'Suspended', 'zh-CN': '运航管制', ja: '運航規制', vi: 'Tạm dừng chạy tàu', ru: 'Рейсы приостановлены' },
  stDelay: { ko: '대기 / 지연', en: 'Waiting / Delayed', 'zh-CN': '等待 / 延误', ja: '待機 / 遅延', vi: 'Chờ / Trễ', ru: 'Ожидание / задержка' },
  bBefore: { ko: '출항전', en: 'Scheduled', 'zh-CN': '待开航', ja: '出航前', vi: 'Sắp khởi hành', ru: 'Ожидается' },
  bSailing: { ko: '운항중', en: 'Sailing', 'zh-CN': '航行中', ja: '運航中', vi: 'Đang chạy', ru: 'В пути' },
  bDone: { ko: '완료', en: 'Arrived', 'zh-CN': '已到达', ja: '到着済', vi: 'Đã đến', ru: 'Прибыл' },
  bControl: { ko: '통제', en: 'Suspended', 'zh-CN': '管制', ja: '規制', vi: 'Tạm dừng', ru: 'Приостановлен' },
  bNoService: { ko: '비운항', en: 'Not operating', 'zh-CN': '停航', ja: '運休', vi: 'Không chạy', ru: 'Не выполняется' },
  bCanceled: { ko: '결항', en: 'Canceled', 'zh-CN': '取消', ja: '欠航', vi: 'Hủy chuyến', ru: 'Отменён' },
  bOff: { ko: '휴항', en: 'Off-season', 'zh-CN': '休航', ja: '休航', vi: 'Tạm nghỉ', ru: 'Не ходит' },
  bNormal: { ko: '정상', en: 'Normal', 'zh-CN': '正常', ja: '通常', vi: 'Bình thường', ru: 'По графику' },
  bExtra: { ko: '증선', en: 'Extra sailing', 'zh-CN': '加班', ja: '増便', vi: 'Tăng chuyến', ru: 'Доп. рейс' },
  bWait: { ko: '대기', en: 'Waiting', 'zh-CN': '等待', ja: '待機', vi: 'Chờ', ru: 'Ожидание' },
  bDelay: { ko: '지연', en: 'Delayed', 'zh-CN': '延误', ja: '遅延', vi: 'Trễ', ru: 'Задержка' },

  // ── 섹션 ──
  secSafety: { ko: '선박 필수 안전 정보', en: 'Essential Safety Information', 'zh-CN': '船舶必备安全信息', ja: '船舶の必須安全情報', vi: 'Thông tin an toàn thiết yếu', ru: 'Главное о безопасности' },
  secExtra: { ko: '편리한 부가 서비스 안내', en: 'Other Useful Services', 'zh-CN': '便民附加服务', ja: '便利な付加サービス', vi: 'Dịch vụ tiện ích', ru: 'Полезные сервисы' },
  koreanOnlyTag: { ko: '', en: 'Korean', 'zh-CN': '韩文', ja: '韓国語', vi: 'Tiếng Hàn', ru: 'на корейском' },

  checklistTitle: { ko: '출항 전 점검표 확인', en: 'Pre-departure Safety Checklist', 'zh-CN': '开航前安全检查表', ja: '出航前点検表の確認', vi: 'Bảng kiểm tra trước khi xuất bến', ru: 'Предрейсовая проверка' },
  checklistDesc: { ko: '우리 배가 안전하게 점검되었는지 최신 점검표를 직접 확인해보세요!', en: 'See the latest checklist showing this ship was inspected before departure.', 'zh-CN': '亲自查看最新检查表，确认本船已完成安全检查。', ja: '本船が出航前に安全点検を受けたか、最新の点検表で確認できます。', vi: 'Xem bảng kiểm tra mới nhất để biết tàu đã được kiểm tra an toàn trước khi xuất bến.', ru: 'Последний контрольный лист: судно проверено перед отправлением.' },
  checklistGuide: { ko: '점검표 보기', en: 'View', 'zh-CN': '查看', ja: '見る', vi: 'Xem', ru: 'Открыть' },

  regsTitle: { ko: '운항관리규정 열람', en: 'Operation Management Rules', 'zh-CN': '运航管理规程', ja: '運航管理規程の閲覧', vi: 'Quy định quản lý vận hành', ru: 'Правила эксплуатации судна' },
  regsDesc: { ko: '선박 통제 규정, 차량 적재 및 허용 기준 등을 확인할 수 있습니다.', en: 'Sailing restriction rules, vehicle loading limits and other standards.', 'zh-CN': '可查看船舶管制规定、车辆装载及允许标准等。', ja: '運航規制の基準や車両積載の基準などを確認できます。', vi: 'Quy định hạn chế chạy tàu, tiêu chuẩn chở xe và các quy chuẩn khác.', ru: 'Ограничения выхода в море, правила погрузки автомобилей и другие нормы.' },
  regsGuide: { ko: '규정 보기', en: 'View', 'zh-CN': '查看', ja: '見る', vi: 'Xem', ru: 'Открыть' },

  safetyTitle: { ko: '여객선 안전정보 조회', en: 'Ferry Safety Information', 'zh-CN': '客轮安全信息查询', ja: '旅客船安全情報', vi: 'Thông tin an toàn tàu khách', ru: 'Сведения о безопасности парома' },
  safetyDesc: { ko: '선박 검사 이력과 사고 현황 등 안전 핵심 정보를 투명하게 공개합니다.', en: 'Inspection history, accident records and other key safety facts, openly disclosed.', 'zh-CN': '公开船舶检验记录、事故情况等核心安全信息。', ja: '船舶の検査履歴や事故状況など、安全に関する主要情報を公開しています。', vi: 'Công khai lịch sử kiểm định, tình hình tai nạn và các thông tin an toàn chính.', ru: 'История освидетельствований, аварии и другие ключевые сведения — в открытом доступе.' },
  safetyGuide: { ko: '정보 보기', en: 'View', 'zh-CN': '查看', ja: '見る', vi: 'Xem', ru: 'Открыть' },

  certTitle: { ko: '운항증명서 발급하기', en: 'Ferry Operation Certificate', 'zh-CN': '开具运航证明', ja: '運航証明書の発行', vi: 'Cấp giấy xác nhận chuyến tàu', ru: 'Справка о рейсе' },
  certDesc: { ko: '여객선의 운항과 결항 사실을 증빙할 수 있는 문서를 쉽고 빠르게 발급받으세요.', en: 'Get an official document proving a sailing ran or was canceled.', 'zh-CN': '快速开具证明客轮运航或停航事实的文件。', ja: '旅客船の運航・欠航を証明する書類を簡単に発行できます。', vi: 'Nhận giấy tờ chứng minh chuyến tàu đã chạy hoặc bị hủy.', ru: 'Официальный документ о том, что рейс выполнен или отменён.' },
  certGuide: { ko: '발급하기', en: 'Issue', 'zh-CN': '开具', ja: '発行', vi: 'Cấp', ru: 'Получить' },

  mtisTitle: { ko: '실시간 선박 위치 (MTIS 앱)', en: 'Live Ship Location (MTIS app)', 'zh-CN': '实时船舶位置（MTIS 应用）', ja: 'リアルタイム船舶位置（MTISアプリ）', vi: 'Vị trí tàu trực tiếp (ứng dụng MTIS)', ru: 'Где сейчас судно (приложение MTIS)' },
  mtisDesc: { ko: '공식 앱을 설치하고 전국 모든 여객선의 실시간 위치와 정보를 손쉽게 확인하세요.', en: 'Install the official app to see the live position of every ferry in Korea.', 'zh-CN': '安装官方应用，随时查看全国客轮的实时位置和信息。', ja: '公式アプリで全国の旅客船の現在位置と情報を確認できます。', vi: 'Cài ứng dụng chính thức để xem vị trí trực tiếp của mọi tàu khách trên cả nước.', ru: 'Официальное приложение: местоположение всех паромов Кореи в реальном времени.' },
  mtisGuide: { ko: '앱 설치', en: 'Install', 'zh-CN': '安装', ja: 'インストール', vi: 'Cài đặt', ru: 'Установить' },

  vrTitle: { ko: 'VR 여객선 안전체험', en: 'VR Ferry Safety Experience', 'zh-CN': 'VR 客轮安全体验', ja: 'VR旅客船安全体験', vi: 'Trải nghiệm an toàn tàu khách VR', ru: 'VR-тренинг по безопасности' },
  vrDesc: { ko: '가상현실로 체험하는 여객선 안전 교육 콘텐츠를 시청하세요.', en: 'Watch ferry safety training in virtual reality.', 'zh-CN': '通过虚拟现实观看客轮安全教育内容。', ja: 'VRで旅客船の安全教育コンテンツを体験できます。', vi: 'Xem nội dung hướng dẫn an toàn tàu khách bằng thực tế ảo.', ru: 'Обучение безопасности на пароме в виртуальной реальности.' },
  vrGuide: { ko: '체험하기', en: 'Try it', 'zh-CN': '体验', ja: '体験する', vi: 'Trải nghiệm', ru: 'Смотреть' },

  evTitle: { ko: '전기차 배터리 안심 점검 서비스', en: 'Free EV Battery Check', 'zh-CN': '电动汽车电池安全检查', ja: 'EVバッテリー安心点検サービス', vi: 'Kiểm tra pin xe điện miễn phí', ru: 'Проверка батареи электромобиля' },
  evDesc: { ko: '사전 예약을 통해 출항 전 전기차 배터리 안심 점검서비스를 무상으로 받아보세요.', en: 'Book ahead for a free battery safety check before you board.', 'zh-CN': '提前预约，开航前免费检查电动汽车电池。', ja: '事前予約で、出航前にEVバッテリーの点検を無料で受けられます。', vi: 'Đặt trước để được kiểm tra an toàn pin xe điện miễn phí trước khi lên tàu.', ru: 'Бесплатная проверка батареи перед посадкой по предварительной записи.' },
  evGuide: { ko: '안심 예약', en: 'Book', 'zh-CN': '预约', ja: '予約', vi: 'Đặt lịch', ru: 'Записаться' },

  islandTitle: { ko: '섬 관광 플랫폼', en: 'Island Travel Platform', 'zh-CN': '海岛旅游平台', ja: '島観光プラットフォーム', vi: 'Nền tảng du lịch đảo', ru: 'Туризм по островам' },
  islandDesc: { ko: '도장 모으기 여행을 통해 섬의 자연과 문화를 체험해보세요.', en: 'Collect stamps as you explore island nature and culture.', 'zh-CN': '通过集章旅行体验海岛的自然与文化。', ja: 'スタンプラリーで島の自然と文化を体験しましょう。', vi: 'Sưu tầm con dấu và khám phá thiên nhiên, văn hóa các đảo.', ru: 'Собирайте штампы, знакомясь с природой и культурой островов.' },
  islandGuide: { ko: '참여하기', en: 'Join', 'zh-CN': '参与', ja: '参加する', vi: 'Tham gia', ru: 'Участвовать' },

  linkDefaultDesc: { ko: '여객선 이용을 위한 편리한 부가 서비스입니다.', en: 'A handy service for ferry passengers.', 'zh-CN': '为客轮乘客提供的便民服务。', ja: '旅客船をご利用の方のための便利なサービスです。', vi: 'Dịch vụ tiện ích cho hành khách đi tàu.', ru: 'Полезный сервис для пассажиров.' },
  linkDefaultGuide: { ko: '바로가기', en: 'Open', 'zh-CN': '前往', ja: '開く', vi: 'Mở', ru: 'Открыть' },

  // ── 하단 ──
  footerOrg: { ko: '한국해양교통안전공단 목포운항관리센터', en: 'KOMSA Mokpo Operation Management Center', 'zh-CN': '韩国海洋交通安全公团 木浦运航管理中心', ja: '韓国海洋交通安全公団 木浦運航管理センター', vi: 'KOMSA – Trung tâm Quản lý Vận hành Mokpo', ru: 'KOMSA, Центр управления рейсами Мокпо' },
  footerOrgSub: { ko: '', en: 'Korea Maritime Transportation Safety Authority', 'zh-CN': 'Korea Maritime Transportation Safety Authority', ja: 'Korea Maritime Transportation Safety Authority', vi: 'Cơ quan An toàn Giao thông Hàng hải Hàn Quốc', ru: 'Корейское агентство безопасности морского транспорта' },
  footerRights: { ko: '본 관리 시스템의 모든 권리는 공단에 있습니다.', en: 'All rights reserved by KOMSA.', 'zh-CN': '本系统所有权利归公团所有。', ja: '本システムの権利は公団に帰属します。', vi: 'Bản quyền thuộc về KOMSA.', ru: 'Все права принадлежат KOMSA.' },
  footerSlogan: { ko: '🌊 세상에서 가장 안전한 바닷길을 만듭니다.', en: '🌊 Making the world’s safest sea routes.', 'zh-CN': '🌊 打造世界上最安全的海上航线。', ja: '🌊 世界で最も安全な海の道をつくります。', vi: '🌊 Kiến tạo những tuyến đường biển an toàn nhất thế giới.', ru: '🌊 Делаем морские пути самыми безопасными в мире.' },

  // ── 공지 팝업 ──
  noticeHeader: { ko: '공지사항 및 시간표 안내', en: 'Notices & Timetables', 'zh-CN': '公告及时刻表', ja: 'お知らせ・時刻表', vi: 'Thông báo & lịch tàu', ru: 'Объявления и расписание' },
  noticeLegacyTitle: { ko: '알림 메시지', en: 'Notice', 'zh-CN': '通知', ja: 'お知らせ', vi: 'Thông báo', ru: 'Уведомление' },
  noticeKoreanOnly: { ko: '', en: 'Notices are posted in Korean only.', 'zh-CN': '公告仅提供韩文版本。', ja: 'お知らせは韓国語のみの掲載です。', vi: 'Thông báo chỉ có bằng tiếng Hàn.', ru: 'Объявления публикуются только на корейском.' },
  noticeZoom: { ko: '🔍 크게보기', en: '🔍 Enlarge', 'zh-CN': '🔍 放大', ja: '🔍 拡大', vi: '🔍 Phóng to', ru: '🔍 Увеличить' },
  noticeTapClose: { ko: '터치하여 닫기 ✕', en: 'Tap to close ✕', 'zh-CN': '点击关闭 ✕', ja: 'タップで閉じる ✕', vi: 'Chạm để đóng ✕', ru: 'Нажмите, чтобы закрыть ✕' },
  hideToday: { ko: '오늘 하루 보지 않기', en: 'Hide for today', 'zh-CN': '今日不再显示', ja: '今日は表示しない', vi: 'Ẩn trong hôm nay', ru: 'Не показывать сегодня' },
  ok: { ko: '확인', en: 'OK', 'zh-CN': '确定', ja: 'OK', vi: 'OK', ru: 'OK' },

  // ── 미등록 링크 팝업 ──
  popupTitle: { ko: '서비스 안내', en: 'Service Notice', 'zh-CN': '服务提示', ja: 'サービスのご案内', vi: 'Thông báo dịch vụ', ru: 'Информация' },
  popupBody: { ko: '해당 선박의 **{title}** 정보가 아직 등록되지 않았거나, 시스템 연결 오류를 **해결 중**입니다.', en: '**{title}** for this ship has not been registered yet, or a connection problem is **being fixed**.', 'zh-CN': '本船的**{title}**信息尚未登记，或系统连接故障**正在处理中**。', ja: '本船の**{title}**はまだ登録されていないか、接続エラーを**対応中**です。', vi: '**{title}** của tàu này chưa được đăng ký hoặc lỗi kết nối **đang được khắc phục**.', ru: '**{title}** для этого судна ещё не добавлены, или ошибка соединения **устраняется**.' },
  popupBody2: { ko: '최대한 빠르게 안전 정보를 확인하실 수 있도록 조치하겠습니다.', en: 'We will make the safety information available as soon as possible.', 'zh-CN': '我们会尽快让您查看到安全信息。', ja: 'できるだけ早く安全情報をご確認いただけるよう対応いたします。', vi: 'Chúng tôi sẽ sớm cung cấp thông tin an toàn.', ru: 'Мы постараемся как можно скорее это исправить.' },

  // ── 찜하기 ──
  favDone: { ko: "'이 배 찜하기' 완료!", en: 'Ship saved!', 'zh-CN': '已收藏此船！', ja: 'この船をお気に入りに登録しました！', vi: 'Đã lưu tàu này!', ru: 'Судно сохранено!' },
  favDesc: { ko: '바탕화면에 설치해두시면\n더욱 편하게 보실 수 있습니다.', en: 'Add it to your home screen\nfor quick access.', 'zh-CN': '添加到手机主屏幕，\n查看更方便。', ja: 'ホーム画面に追加すると\nさらに便利です。', vi: 'Thêm vào màn hình chính\nđể mở nhanh hơn.', ru: 'Добавьте страницу на главный экран\nдля быстрого доступа.' },
  favHowto: { ko: '📱 내 폰 바탕화면에 추가하는 법:', en: '📱 How to add to your home screen:', 'zh-CN': '📱 添加到主屏幕的方法：', ja: '📱 ホーム画面への追加方法：', vi: '📱 Cách thêm vào màn hình chính:', ru: '📱 Как добавить на главный экран:' },
  favIos1: { ko: '화면 밑의 **사각형 화살표 (↑)** 터치', en: 'Tap the **Share button (↑)** at the bottom', 'zh-CN': '点击屏幕下方的**分享按钮 (↑)**', ja: '画面下の**共有ボタン (↑)** をタップ', vi: 'Chạm **nút Chia sẻ (↑)** ở cuối màn hình', ru: 'Нажмите **«Поделиться» (↑)** внизу экрана' },
  favAnd1: { ko: '화면 구석의 **점 세개 (⋮)** 터치', en: 'Tap the **three dots (⋮)** in the corner', 'zh-CN': '点击屏幕角落的**三个点 (⋮)**', ja: '画面隅の**3点メニュー (⋮)** をタップ', vi: 'Chạm **dấu ba chấm (⋮)** ở góc màn hình', ru: 'Нажмите **три точки (⋮)** в углу' },
  favStep2: { ko: "**'홈 화면에 추가'** 터치 끝!", en: "Tap **'Add to Home Screen'** — done!", 'zh-CN': '点击**“添加到主屏幕”**即可！', ja: '**「ホーム画面に追加」** をタップして完了！', vi: 'Chạm **"Thêm vào Màn hình chính"** là xong!', ru: 'Выберите **«На главный экран»** — готово!' },
  favOk: { ko: '내용을 확인했습니다', en: 'Got it', 'zh-CN': '知道了', ja: '確認しました', vi: 'Đã hiểu', ru: 'Понятно' },

  // ── 만족도 설문 ──
  svTitle: { ko: '서비스가 도움이 되셨나요?', en: 'Was this service helpful?', 'zh-CN': '本服务对您有帮助吗？', ja: 'このサービスは役に立ちましたか？', vi: 'Dịch vụ có hữu ích với bạn không?', ru: 'Был ли сервис полезен?' },
  svSub: { ko: '{ship} 이용 고객님, 잠깐이면 됩니다. 익명으로 처리됩니다.', en: 'Dear {ship} passenger, this takes only a moment and is anonymous.', 'zh-CN': '{ship} 的乘客您好，只需片刻，匿名填写。', ja: '{ship}をご利用のお客様、すぐに終わります。回答は匿名です。', vi: 'Quý khách đi tàu {ship}, chỉ mất một chút thời gian và hoàn toàn ẩn danh.', ru: 'Пассажир судна {ship}, это займёт минуту. Опрос анонимный.' },
  svRate1: { ko: '많이 아쉬워요', en: 'Very poor', 'zh-CN': '很不满意', ja: 'とても不満', vi: 'Rất không hài lòng', ru: 'Очень плохо' },
  svRate2: { ko: '조금 아쉬워요', en: 'Poor', 'zh-CN': '不太满意', ja: 'やや不満', vi: 'Chưa hài lòng', ru: 'Плохо' },
  svRate3: { ko: '보통이에요', en: 'Okay', 'zh-CN': '一般', ja: 'ふつう', vi: 'Bình thường', ru: 'Нормально' },
  svRate4: { ko: '만족해요', en: 'Good', 'zh-CN': '满意', ja: '満足', vi: 'Hài lòng', ru: 'Хорошо' },
  svRate5: { ko: '매우 만족해요', en: 'Excellent', 'zh-CN': '非常满意', ja: 'とても満足', vi: 'Rất hài lòng', ru: 'Отлично' },
  svRateHint: { ko: '별을 눌러 평가해 주세요', en: 'Tap a star to rate', 'zh-CN': '请点击星星评分', ja: '星をタップして評価してください', vi: 'Chạm vào ngôi sao để đánh giá', ru: 'Нажмите на звезду, чтобы оценить' },
  svQ1: { ko: '필요한 안전정보를 쉽게 확인하셨나요?', en: 'Was the safety information easy to find?', 'zh-CN': '您是否轻松找到了所需的安全信息？', ja: '必要な安全情報は簡単に確認できましたか？', vi: 'Bạn có dễ dàng tìm thấy thông tin an toàn cần thiết không?', ru: 'Легко ли было найти нужную информацию о безопасности?' },
  svQ1Yes: { ko: '네, 쉬웠어요', en: 'Yes, easy', 'zh-CN': '是，很容易', ja: 'はい、簡単', vi: 'Có, dễ', ru: 'Да, легко' },
  svQ1Ok: { ko: '보통이에요', en: 'Neutral', 'zh-CN': '一般', ja: 'ふつう', vi: 'Bình thường', ru: 'Средне' },
  svQ1No: { ko: '아쉬웠어요', en: 'Not really', 'zh-CN': '不太容易', ja: 'いいえ', vi: 'Không dễ', ru: 'Не очень' },
  svQ2: { ko: '승선 전 우리 배 안전정보(점검표·규정)를 확인하셨나요?', en: 'Did you check this ship’s safety information (checklist, rules) before boarding?', 'zh-CN': '登船前您是否查看了本船的安全信息（检查表、规程）？', ja: '乗船前に本船の安全情報（点検表・規程）を確認しましたか？', vi: 'Bạn đã xem thông tin an toàn của tàu (bảng kiểm tra, quy định) trước khi lên tàu chưa?', ru: 'Смотрели ли вы сведения о безопасности судна (проверка, правила) перед посадкой?' },
  svQ2Yes: { ko: '네, 확인했어요', en: 'Yes', 'zh-CN': '是，已查看', ja: 'はい、確認した', vi: 'Có, đã xem', ru: 'Да' },
  svQ2No: { ko: '아니요', en: 'No', 'zh-CN': '没有', ja: 'いいえ', vi: 'Chưa', ru: 'Нет' },
  svPlaceholder: { ko: '개선 의견이 있다면 남겨주세요 (선택)', en: 'Any suggestions? (optional)', 'zh-CN': '如有改进意见请留言（选填）', ja: 'ご意見があればご記入ください（任意）', vi: 'Góp ý cải thiện (không bắt buộc)', ru: 'Ваши предложения (необязательно)' },
  svError: { ko: '제출 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.', en: 'Something went wrong. Please try again shortly.', 'zh-CN': '提交时出错，请稍后再试。', ja: '送信中にエラーが発生しました。しばらくしてから再度お試しください。', vi: 'Đã xảy ra lỗi. Vui lòng thử lại sau.', ru: 'Ошибка при отправке. Попробуйте позже.' },
  svSubmit: { ko: '제출하기', en: 'Submit', 'zh-CN': '提交', ja: '送信', vi: 'Gửi', ru: 'Отправить' },
  svSubmitting: { ko: '제출 중…', en: 'Submitting…', 'zh-CN': '提交中…', ja: '送信中…', vi: 'Đang gửi…', ru: 'Отправка…' },
  svSkip: { ko: '다음에 할게요 · 오늘 그만 보기', en: 'Maybe later · Hide for today', 'zh-CN': '下次再说 · 今日不再显示', ja: 'あとで · 今日は表示しない', vi: 'Để sau · Ẩn hôm nay', ru: 'Позже · Не показывать сегодня' },
  svPrivacy: { ko: '개인을 식별할 수 있는 정보는 수집하지 않습니다.', en: 'We do not collect any personally identifiable information.', 'zh-CN': '我们不收集任何可识别个人身份的信息。', ja: '個人を特定できる情報は収集しません。', vi: 'Chúng tôi không thu thập thông tin nhận dạng cá nhân.', ru: 'Мы не собираем персональные данные.' },
  svThanks: { ko: '감사합니다!', en: 'Thank you!', 'zh-CN': '谢谢！', ja: 'ありがとうございます！', vi: 'Cảm ơn bạn!', ru: 'Спасибо!' },
  svThanksSub: { ko: '여러분의 의견이 더 안전한 바닷길을 만듭니다.', en: 'Your feedback helps make the seas safer.', 'zh-CN': '您的意见让海上航线更安全。', ja: '皆さまの声がより安全な海の道をつくります。', vi: 'Ý kiến của bạn giúp đường biển an toàn hơn.', ru: 'Ваше мнение делает морские пути безопаснее.' },
  close: { ko: '닫기', en: 'Close', 'zh-CN': '关闭', ja: '閉じる', vi: 'Đóng', ru: 'Закрыть' },

  // ── 음성 안내(TTS) ──
  ttsListen: { ko: '음성 안내 듣기', en: 'Listen to audio guide', 'zh-CN': '收听语音导览', ja: '音声案内を聞く', vi: 'Nghe hướng dẫn bằng giọng nói', ru: 'Прослушать аудиогид' },
  ttsStop: { ko: '음성 안내 정지', en: 'Stop audio guide', 'zh-CN': '停止语音导览', ja: '音声案内を停止', vi: 'Dừng hướng dẫn', ru: 'Остановить аудиогид' },
  ttsIntro: { ko: '안녕하세요. {ship} 여객선 안전정보 페이지입니다.', en: 'Hello. This is the safety information page for the ferry {ship}.', 'zh-CN': '您好。这里是客轮{ship}的安全信息页面。', ja: 'こんにちは。旅客船{ship}の安全情報ページです。', vi: 'Xin chào. Đây là trang thông tin an toàn của tàu khách {ship}.', ru: 'Здравствуйте. Это страница с информацией о безопасности парома {ship}.' },
  ttsStatus: { ko: '현재 운항 상태는 {status} 입니다.', en: 'Current status: {status}.', 'zh-CN': '当前运航状态：{status}。', ja: '現在の運航状況は{status}です。', vi: 'Tình trạng hiện tại: {status}.', ru: 'Текущий статус: {status}.' },
  ttsSchedIntro: { ko: '오늘의 운항 스케줄을 안내해 드리겠습니다.', en: 'Here are today’s sailings.', 'zh-CN': '下面为您播报今日航次。', ja: '本日の運航スケジュールをご案内します。', vi: 'Sau đây là lịch chạy tàu hôm nay.', ru: 'Расписание рейсов на сегодня.' },
  ttsItem: { ko: '{i}번째 항차. {time} 출발. {from}에서 {to}행. 상태는 {status} 입니다.', en: 'Sailing {i}. Departs {time}, from {from} to {to}. Status: {status}.', 'zh-CN': '第{i}个航次。{time}出发，从{from}开往{to}。状态：{status}。', ja: '{i}便目。{time}発、{from}から{to}行き。状況は{status}です。', vi: 'Chuyến thứ {i}. Khởi hành {time}, từ {from} đến {to}. Tình trạng: {status}.', ru: 'Рейс {i}. Отправление в {time}, из {from} в {to}. Статус: {status}.' },
  ttsNone: { ko: '현재 등록된 운항 스케줄 정보가 없습니다.', en: 'There is no schedule information at the moment.', 'zh-CN': '目前没有航次信息。', ja: '現在、登録された運航スケジュールはありません。', vi: 'Hiện chưa có thông tin lịch chạy tàu.', ru: 'Сейчас нет данных о расписании.' },
  ttsMenu: { ko: '이 페이지에서는 출항 전 점검표 확인, 운항관리규정 열람, 여객선 안전정보 조회 등의 메뉴를 이용하실 수 있습니다.', en: 'On this page you can view the pre-departure checklist, the operation management rules, and ferry safety information.', 'zh-CN': '本页面可查看开航前检查表、运航管理规程和客轮安全信息。', ja: 'このページでは、出航前点検表、運航管理規程、旅客船安全情報を確認できます。', vi: 'Trang này cho phép xem bảng kiểm tra trước khi xuất bến, quy định quản lý vận hành và thông tin an toàn tàu khách.', ru: 'На этой странице доступны предрейсовая проверка, правила эксплуатации и сведения о безопасности парома.' },
  ttsOutro: { ko: '안전한 바닷길, 한국해양교통안전공단이 함께합니다.', en: 'KOMSA is with you for safe sea travel.', 'zh-CN': '韩国海洋交通安全公团与您一起守护安全海路。', ja: '安全な海の道を、韓国海洋交通安全公団がお守りします。', vi: 'KOMSA đồng hành cùng bạn trên những chuyến đi biển an toàn.', ru: 'KOMSA заботится о безопасности ваших морских поездок.' },
} satisfies Record<string, Entry>;

export type DictKey = keyof typeof DICT;

/** 문구 가져오기. {name} 자리표시자를 vars로 치환 */
export function t(lang: Lang, key: DictKey, vars?: Record<string, string | number>): string {
  const entry: Entry = DICT[key];
  let s = entry[lang] ?? entry.ko;
  if (vars) {
    for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
  }
  return s;
}

// ── 운항 상태 번역 ──
const BADGE_KEYS: [string, DictKey][] = [
  ['출항전', 'bBefore'], ['운항중', 'bSailing'], ['완료', 'bDone'], ['비운항', 'bNoService'], ['비운', 'bNoService'],
  ['통제', 'bControl'], ['결항', 'bCanceled'], ['휴항', 'bOff'], ['증선', 'bExtra'], ['증회', 'bExtra'],
  ['지연', 'bDelay'], ['대기', 'bWait'], ['정상', 'bNormal'],
];
const LABEL_KEYS: Record<string, DictKey> = {
  '정보 준비 중': 'stReady', '정상 운항': 'stNormal', '비운항': 'stNoService', '운항 통제': 'stControl', '대기 / 지연': 'stDelay',
};

/** 공단 API의 운항 상태 문구(출항전·운항중 등)를 번역. 모르는 문구는 원문 그대로 */
export function trStatus(lang: Lang, ko: string): string {
  if (lang === 'ko' || !ko) return ko;
  const exact = LABEL_KEYS[ko.trim()];
  if (exact) return t(lang, exact);
  const hit = BADGE_KEYS.find(([k]) => ko.includes(k));
  return hit ? t(lang, hit[1]) : ko;
}

// ── 항구 이름 ──
// 한자권(중국어·일본어)은 한자 표기, 그 외 언어는 로마자. 목록에 없는 항구는 자동 로마자 변환
const PORTS: Record<string, { en: string; zh?: string; ja?: string }> = {
  '목포': { en: 'Mokpo', zh: '木浦', ja: '木浦' },
  '제주': { en: 'Jeju', zh: '济州', ja: '済州' },
  '흑산': { en: 'Heuksan', zh: '黑山', ja: '黒山' },
  '홍도': { en: 'Hongdo', zh: '红岛', ja: '紅島' },
  '가거': { en: 'Gageo', zh: '可居', ja: '可居' },
  '진도': { en: 'Jindo', zh: '珍岛', ja: '珍島' },
  '증도': { en: 'Jeungdo', zh: '曾岛', ja: '曽島' },
  '비금‧도초': { en: 'Bigeum·Docho' },
  '도초(시목)': { en: 'Docho (Simok)' },
  '하의(당두)': { en: 'Haui (Dangdu)' },
  '진리': { en: 'Jilli' },
  '봉리': { en: 'Bongni' },
  '병풍(나리)': { en: 'Byeongpung (Nari)' },
  '송도(지도)': { en: 'Songdo (Jido)' },
  '우수영': { en: 'Usuyeong' },
  '서거차': { en: 'Seogeocha' },
  '상태동리': { en: 'Sangtae-dongni' },
};

export function trPort(lang: Lang, ko: string): string {
  if (lang === 'ko' || !ko) return ko;
  const name = ko.trim();
  const p = PORTS[name];
  if (p) {
    if (lang === 'zh-CN' && p.zh) return p.zh;
    if (lang === 'ja' && p.ja) return p.ja;
    return p.en;
  }
  return romanize(name);
}

// ── 선박명 영문 표기 (외국어 화면 공통, 한글명은 아래에 함께 표기) ──
// 영어에서 온 이름은 원래 영어로, 우리말 이름은 로마자로. '○호'는 No.○
// ※ 초안: 선박국적증서·선사 공식 영문명과 다르면 여기만 고치면 됨
const SHIPS: Record<string, string> = {
  '가사페리호': 'Gasa Ferry',
  '뉴돌핀호': 'New Dolphin',
  '뉴드림호': 'New Dream',
  '뉴엔젤호': 'New Angel',
  '뉴퀸': 'New Queen',
  '대흥고속카페리': 'Daeheung Express Car Ferry',
  '도초카훼리2호': 'Docho Car Ferry No.2',
  '도초카훼리호': 'Docho Car Ferry',
  '동양골드': 'Dongyang Gold',
  '산타모니카': 'Santa Monica',
  '새섬관매호': 'Saeseom Gwanmae',
  '새섬두레호': 'Saeseom Dure',
  '섬드리비금농협고속페리': 'Seomdeuri Bigeum Nonghyup Express Ferry',
  '섬사랑3호': 'Seomsarang No.3',
  '섬사랑6호': 'Seomsarang No.6',
  '섬사랑9호': 'Seomsarang No.9',
  '섬사랑10호': 'Seomsarang No.10',
  '섬사랑11호': 'Seomsarang No.11',
  '섬사랑12호': 'Seomsarang No.12',
  '섬사랑13호': 'Seomsarang No.13',
  '섬사랑15호': 'Seomsarang No.15',
  '섬사랑16호': 'Seomsarang No.16',
  '섬사랑17호': 'Seomsarang No.17',
  '슬로시티호': 'Slow City',
  '슬로시티2호': 'Slow City No.2',
  '슬로시티3호': 'Slow City No.3',
  '슬로시티5호': 'Slow City No.5',
  '슬로시티6호': 'Slow City No.6',
  '슬로아일랜드호': 'Slow Island',
  '엔젤호': 'Angel',
  '영광사랑': 'Yeonggwang Sarang',
  '우도랜드1호': 'Udo Land No.1',
  '천사1호': 'Cheonsa No.1',
  '천사2호': 'Cheonsa No.2',
  '천사3호': 'Cheonsa No.3',
  '천사카훼리호': 'Cheonsa Car Ferry',
  '퀸메리': 'Queen Mary',
  '퀸제누비아': 'Queen Jenuvia',
  '퀸제누비아2': 'Queen Jenuvia 2',
  '퍼스트엔젤': 'First Angel',
  '플로피아': 'Flopia',
  '플로피아2': 'Flopia 2',
  '핑크돌핀호': 'Pink Dolphin',
  '한림페리11호': 'Hallim Ferry No.11',
  '해진고속카페리': 'Haejin Express Car Ferry',
  '해진아일랜드': 'Haejin Island',
};

/** 외국어 화면용 선박 영문명. 한국어이거나 등록 안 된 선박이면 null(한글명 그대로 표시) */
export function trShip(lang: Lang, ko: string): string | null {
  if (lang === 'ko' || !ko) return null;
  return SHIPS[ko.trim()] ?? null;
}

// ── 운항 통제 사유 (자주 나오는 것만, 그 외 원문) ──
const REASONS: [string, Entry][] = [
  ['풍랑경보', { ko: '풍랑경보', en: 'High-seas warning', 'zh-CN': '风浪警报', ja: '波浪警報', vi: 'Cảnh báo sóng lớn', ru: 'Штормовое предупреждение' }],
  ['풍랑주의보', { ko: '풍랑주의보', en: 'High-seas advisory', 'zh-CN': '风浪预警', ja: '波浪注意報', vi: 'Khuyến cáo sóng lớn', ru: 'Штормовое оповещение' }],
  ['태풍', { ko: '태풍', en: 'Typhoon', 'zh-CN': '台风', ja: '台風', vi: 'Bão', ru: 'Тайфун' }],
  ['안개', { ko: '안개', en: 'Fog', 'zh-CN': '大雾', ja: '霧', vi: 'Sương mù', ru: 'Туман' }],
  ['기상', { ko: '기상악화', en: 'Bad weather', 'zh-CN': '天气恶劣', ja: '悪天候', vi: 'Thời tiết xấu', ru: 'Плохая погода' }],
  ['검사', { ko: '선박 검사', en: 'Ship inspection', 'zh-CN': '船舶检验', ja: '船舶検査', vi: 'Kiểm định tàu', ru: 'Освидетельствование судна' }],
  ['휴항', { ko: '휴항', en: 'Off-season', 'zh-CN': '休航', ja: '休航', vi: 'Tạm nghỉ', ru: 'Не ходит' }],
];
export function trReason(lang: Lang, ko: string): string {
  if (lang === 'ko' || !ko) return ko;
  const hit = REASONS.find(([k]) => ko.includes(k));
  return hit ? hit[1][lang] : ko;
}

// ── 한글 → 로마자(국어의 로마자 표기법 간이 구현) ──
const INI = ['g', 'kk', 'n', 'd', 'tt', 'r', 'm', 'b', 'pp', 's', 'ss', '', 'j', 'jj', 'ch', 'k', 't', 'p', 'h'];
const MED = ['a', 'ae', 'ya', 'yae', 'eo', 'e', 'yeo', 'ye', 'o', 'wa', 'wae', 'oe', 'yo', 'u', 'wo', 'we', 'wi', 'yu', 'eu', 'ui', 'i'];
const FIN = ['', 'k', 'k', 'k', 'n', 'n', 'n', 't', 'l', 'k', 'm', 'l', 'l', 'l', 'p', 'l', 'm', 'p', 'p', 't', 't', 'ng', 't', 't', 'k', 't', 'p', 't'];
// 받침 뒤에 모음(ㅇ)이 오면 받침을 다음 음절 첫소리로 넘김
const FIN_LINK = ['', 'g', 'kk', 'gs', 'n', 'nj', 'nh', 'd', 'r', 'lg', 'lm', 'lb', 'ls', 'lt', 'lp', 'lh', 'm', 'b', 'bs', 's', 'ss', 'ng', 'j', 'ch', 'k', 't', 'p', 'h'];

export function romanize(text: string): string {
  const out: string[] = [];
  const chars = [...text];
  for (let i = 0; i < chars.length; i++) {
    const code = chars[i].charCodeAt(0) - 0xac00;
    if (code < 0 || code > 11171) { out.push(chars[i]); continue; }
    const ini = Math.floor(code / 588), med = Math.floor((code % 588) / 28), fin = code % 28;
    const nextCode = i + 1 < chars.length ? chars[i + 1].charCodeAt(0) - 0xac00 : -1;
    const nextIsVowel = nextCode >= 0 && nextCode <= 11171 && Math.floor(nextCode / 588) === 11;
    const prevFin = i > 0 ? (chars[i - 1].charCodeAt(0) - 0xac00) % 28 : 0;
    const prevIsHangul = i > 0 && chars[i - 1].charCodeAt(0) >= 0xac00 && chars[i - 1].charCodeAt(0) <= 0xd7a3;
    let ini_r = INI[ini];
    // ㄹ 받침 뒤 ㄹ → l
    if (ini === 5 && prevIsHangul && prevFin === 8) ini_r = 'l';
    out.push(ini_r + MED[med] + (fin ? (nextIsVowel ? FIN_LINK[fin] : FIN[fin]) : ''));
  }
  const s = out.join('');
  return s.charAt(0).toUpperCase() + s.slice(1);
}
