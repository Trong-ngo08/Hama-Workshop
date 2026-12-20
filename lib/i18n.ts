export type Locale = 'vi' | 'en' | 'ru'

export const DEFAULT_LOCALE: Locale = 'vi'
export const LOCALE_COOKIE = 'hmw_locale'
export const SUPPORTED_LOCALES: readonly Locale[] = ['vi', 'en', 'ru'] as const

export function normalizeLocale(value?: string | null): Locale {
  if (value === 'en') return 'en'
  if (value === 'ru') return 'ru'
  return 'vi'
}

/**
 * Picks 'en' or 'ru' when a first-time visitor's browser prefers English or
 * Russian over Vietnamese (respecting `q=` weights); falls back to 'vi' for
 * Vietnamese users and search bots.
 */
export function detectLocaleFromAcceptLanguage(
  acceptLanguage?: string | null
): Locale {
  if (!acceptLanguage) return DEFAULT_LOCALE

  const ranked = acceptLanguage
    .split(',')
    .map((part) => {
      const [rawTag, ...params] = part.trim().toLowerCase().split(';')
      const qParam = params.find((p) => p.trim().startsWith('q='))
      const q = qParam ? Number.parseFloat(qParam.trim().slice(2)) : 1
      return { tag: rawTag, q: Number.isFinite(q) ? q : 0 }
    })
    .filter((entry) => entry.tag && entry.q > 0)
    .sort((a, b) => b.q - a.q)

  for (const { tag } of ranked) {
    if (tag === 'vi' || tag.startsWith('vi-')) return 'vi'
    if (tag === 'ru' || tag.startsWith('ru-')) return 'ru'
    if (tag === 'en' || tag.startsWith('en-')) return 'en'
  }

  return DEFAULT_LOCALE
}

export function formatKgLocale(grams: number, locale: Locale): string {
  const numberLocale =
    locale === 'ru' ? 'ru-RU' : locale === 'en' ? 'en-US' : 'vi-VN'
  if (grams < 1000) {
    const num = grams.toLocaleString(numberLocale, {
      maximumFractionDigits: 0
    })
    return locale === 'ru' ? `${num} г` : `${num} g`
  }
  const num = (grams / 1000).toLocaleString(numberLocale, {
    maximumFractionDigits: 1
  })
  return locale === 'ru' ? `${num} кг` : `${num} kg`
}

export function formatDurationLocale(hours: number, locale: Locale): string {
  const totalMinutes = Math.round(hours * 60)
  const h = Math.floor(totalMinutes / 60)
  const m = totalMinutes % 60
  if (locale === 'ru') {
    if (h === 0) return `${m} мин`
    return m === 0 ? `${h} ч` : `${h} ч ${m} мин`
  }
  if (locale === 'en') {
    if (h === 0) return `${m} min`
    return m === 0 ? `${h} h` : `${h} h ${m} min`
  }
  if (h === 0) return `${m} phút`
  return m === 0 ? `${h} giờ` : `${h} giờ ${m} phút`
}

const vi = {
  langSwitcher: {
    ariaLabel: 'Chuyển ngôn ngữ',
    viLabel: 'Tiếng Việt',
    enLabel: 'English',
    ruLabel: 'Русский'
  },
  theme: {
    toLight: 'Chuyển sang giao diện sáng',
    toDark: 'Chuyển sang giao diện tối',
    lightTitle: 'Giao diện sáng',
    darkTitle: 'Giao diện tối'
  },
  header: {
    home: 'Trang chủ',
    products: 'Sản phẩm',
    feedbacks: 'Feedback',
    gacha: 'Quay gacha',
    contact: 'Liên hệ',
    customPrint: 'In theo yêu cầu'
  },
  footer: {
    tagline:
      'Xưởng in 3D theo yêu cầu tại Nha Trang. Quà tặng, đèn ngủ, decor và mọi ý tưởng bạn muốn biến thành hiện thực.',
    productsHeading: 'Sản phẩm',
    collection: 'Bộ sưu tập',
    customOrder: 'Đặt hàng riêng',
    brandHeading: 'Thương hiệu',
    contact: 'Liên hệ',
    connectHeading: 'Kết nối',
    address: 'Phước Đồng, Nam Nha Trang, Khánh Hòa',
    facebookLink: 'HMWorkshop trên Facebook',
    copyright:
      '© 2025 HMWorkshop. Chế tác những phiên bản độc bản cho những con người duy nhất.'
  },
  floatingContact: {
    dialogLabel: 'Chat với HMWorkshop qua Messenger',
    messengerSubtitle: 'Nhắn tin qua Messenger',
    closeChat: 'Đóng khung chat',
    greeting: 'Chào bạn! HMWorkshop có thể giúp gì cho bạn ạ?',
    quickReplies: [
      'Mình muốn báo giá in theo yêu cầu',
      'Mẫu có sẵn còn hàng không ạ?',
      'Tư vấn màu sắc giúp mình'
    ],
    inputPlaceholder: 'Nhập tin nhắn...',
    inputAriaLabel: 'Tin nhắn',
    sendAriaLabel: 'Gửi qua Messenger',
    footerNote: 'Tin nhắn sẽ mở trong Messenger để gửi cho shop.',
    zaloAria: 'Nhắn tin Zalo',
    zaloLabel: 'Nhắn Zalo',
    messengerAria: 'Nhắn tin Messenger',
    messengerLabel: 'Nhắn Messenger'
  },
  orderButton: {
    message: 'Nhắn tin'
  },
  home: {
    locationBadge: 'Xưởng in 3D theo yêu cầu tại Nha Trang',
    heroTitleLine1: 'Công nghệ in 3D',
    heroTitleLine2: '× In theo yêu cầu tại Nha Trang',
    heroDescription:
      'Xưởng in 3D theo yêu cầu tại Nha Trang: mô hình, quà tặng, móc khóa, đèn ngủ, decor in bằng nhựa PETG bền đẹp.',
    heroPrimaryCta: 'Xem sản phẩm',
    featuredHeading: 'Mẫu có sẵn',
    featuredDesc:
      'Mỗi sản phẩm là một bản thiết kế riêng — có thể thay đổi màu sắc, kích thước và mang dấu ấn cá nhân.',
    viewAll: 'Xem tất cả',
    marquee: [
      'IN 3D',
      'NHA TRANG',
      'CÁ NHÂN HÓA',
      'ĐỘC BẢN',
      'KHÔNG ĐẠI TRÀ',
      'HMWorkshop',
      'THIẾT KẾ RIÊNG',
      'QUÀ TẶNG Ý NGHĨA',
      'HOÀN THIỆN TỈ MỈ'
    ]
  },
  calculator: {
    title: 'Tính giá in nhanh',
    subtitle: 'Dán link mẫu MakerWorld hoặc tự nhập số gam nhựa và thời gian in',
    tabAriaLabel: 'Cách tính giá',
    tabLink: 'Dán link MakerWorld',
    tabManual: 'Nhập gam & thời gian',
    plasticLabel: 'Nhựa (g)',
    plasticPlaceholder: 'VD: 250',
    hoursLabel: 'Giờ in',
    hoursPlaceholder: 'VD: 5',
    minutesLabel: 'Phút',
    minutesPlaceholder: 'VD: 30',
    quantityLabel: 'Số lượng',
    quantityShort: 'SL',
    quantityTitle: 'Số chiếc in của cùng một mẫu',
    estimatedPrice: 'Giá in ước tính',
    piecesUnit: 'chiếc',
    slicerHint:
      'Lấy số gam nhựa và thời gian in trong phần mềm slicer (Bambu Studio, Orca…), tính theo nhựa PETG.',
    linkAriaLabel: 'Link mẫu trên MakerWorld',
    linkPlaceholder: 'https://makerworld.com/vi/models/...',
    calculateBtn: 'Tính giá',
    fetchError: 'Không lấy được dữ liệu từ MakerWorld.',
    printFilesSuffix: 'file in',
    resetTitle: 'Tính mẫu khác',
    recommendedBadge: 'Shop đề xuất',
    mostPrintedPrefix: 'Nhiều người in nhất',
    printsUnit: 'lượt in',
    profileNoticeBold:
      'Chọn 1 profile chuẩn bạn muốn, giá tính theo profile bạn in, KHÔNG PHẢI TẤT CẢ.',
    convertedPrefix: 'Đã quy đổi',
    convertedSuffix: 'sang PETG.',
    postProcessingNote:
      'Có thể phát sinh chi phí hậu kỳ nếu bạn cần. Đặt nhiều sản phẩm thì tính theo tổng số nhựa của cả đơn.',
    ctaNote:
      'Hãy nhắn tin trực tiếp cho shop để nhận báo giá và ưu đãi thêm cho mẫu.',
    priceFromPrefix: 'Giá in chỉ từ',
    priceFromSuffix: 'nhựa',
    shippingExcluded: 'Chưa bao gồm phí ship.',
    detailsBtn: 'Chi tiết',
    priceTableTitle: 'Bảng giá in 3D',
    colTotalPlastic: 'Tổng nhựa cả đơn',
    colPlasticPrice: 'Giá nhựa',
    underPrefix: 'Dưới',
    fromPrefix: 'Từ',
    machineHourLabel: 'Giờ máy in',
    perHourUnit: 'giờ',
    perGramUnit: 'g',
    formulaNote: 'Giá = tiền nhựa + tiền giờ in, làm tròn đến 1.000đ.',
    petgNote: 'Nhựa PETG.',
    depositRulePrefix: 'Đơn từ',
    depositRuleMid: 'nhựa chỉ cần cọc',
    breakdownPlastic: 'Nhựa:',
    breakdownPrint: 'In:',
    breakdownHoursUnit: 'giờ',
    breakdownTotal: 'Tổng',
    breakdownRounded: '(làm tròn)',
    breakdownEach: 'Mỗi chiếc khoảng',
    depositCalloutPrefix: 'Đơn từ',
    depositCalloutMid: 'nhựa chỉ cần cọc trước',
    depositCalloutSuffix: ', phần còn lại thanh toán khi nhận hàng.',
    minOrderPrefix: 'Shop nhận in theo yêu cầu từ',
    minOrderMid: ', nên bạn cần đặt ít nhất',
    minOrderItems: 'sản phẩm này',
    fullPrepayUnder200g:
      'Đơn dưới 200 g nhựa cần thanh toán trước 100% chi phí trước khi in.'
  },
  products: {
    headingLine1: 'Bộ sưu tập',
    headingLine2: 'Độc bản',
    subtitle:
      'Từng lớp nhựa in 3D chính xác, từng chi tiết hoàn thiện tỉ mỉ. Mỗi sản phẩm đều có thể tùy chỉnh để trở thành của riêng bạn.',
    countSuffix: 'sản phẩm',
    pagePrefix: 'Trang',
    noProductsCount: 'Không có sản phẩm',
    prevPage: 'Trước',
    nextPage: 'Tiếp',
    emptyTitle: 'Trống kho',
    emptyDesc:
      'Chúng tôi không tìm thấy sản phẩm nào khớp với bộ lọc hiện tại của bạn.',
    viewAllBtn: 'Xem tất cả sản phẩm',
    searchPlaceholder: 'Tìm sản phẩm...',
    categoriesHeading: 'Danh mục',
    resetFilters: 'Đặt lại',
    filterBtn: 'Bộ lọc',
    filterSheetTitle: 'Lọc sản phẩm',
    viewDetails: 'Xem chi tiết',
    outOfStock: 'Hết hàng',
    secondImageAlt: 'ảnh 2'
  },
  productDetail: {
    home: 'Trang chủ',
    products: 'Sản phẩm',
    backToList: 'Quay lại danh sách',
    copySuccess: 'Đã copy đường dẫn thành công',
    copiedTitle: 'Đã copy link',
    copyTitle: 'Copy link',
    colorLabel: 'Màu sắc:',
    colorValue: 'Tùy chọn theo yêu cầu',
    orderBtn: 'Đặt hàng',
    badgeCustom: 'Thiết kế riêng',
    badgePrecision: 'In 3D chính xác',
    badgeUnique: 'Độc bản',
    relatedHeading: 'Sản phẩm liên quan',
    relatedSubheading: 'Các sản phẩm khác trong cùng danh mục',
    viewMoreIn: 'Xem thêm trong',
    notFoundTitle: 'Không tìm thấy sản phẩm',
    notFoundDesc: 'Sản phẩm bạn đang tìm kiếm không tồn tại hoặc đã bị xóa.',
    viewAllProducts: 'Xem tất cả sản phẩm',
    backHome: 'Về trang chủ'
  },
  customPrint: {
    badge: 'In 3D theo yêu cầu',
    title: 'In 3D theo yêu cầu tại Nha Trang, Khánh Hòa',
    intro:
      'HMWorkshop là xưởng in 3D ở Nha Trang, nhận in mô hình, quà tặng, đèn ngủ, đồ decor và đồ dùng theo mẫu bạn chọn. Chọn mẫu trên MakerWorld, chọn profile in, xem giá ngay tại đây và nhắn tin cho shop qua Messenger.',
    step1Title: 'Tìm mẫu và copy link',
    step1Desc:
      'Vào MakerWorld (trang chia sẻ mô hình in 3D miễn phí), tìm sản phẩm bạn muốn in rồi copy link trang mẫu đó.',
    openMakerWorld: 'Mở MakerWorld',
    step2Title: 'Dán link để xem giá in',
    step2Desc:
      'Dán link mẫu MakerWorld vào ô bên dưới, giá in sẽ hiện ra ngay.',
    pricePartsTitle: 'Giá in được tính gồm 3 phần:',
    pricePart1: 'Tiền nhựa: số gam nhựa PETG × giá nhựa theo bảng bên dưới.',
    pricePart2Prefix: 'Tiền máy in:',
    pricePart2Suffix: 'in, không đổi theo số lượng.',
    pricePart3: 'Phụ kiện (dây móc, clicker…) nếu có.',
    priceExamplePrefix: 'Tổng làm tròn đến 1.000đ. Ví dụ: mẫu dùng 100 g nhựa, in 5 giờ =',
    tierTitle: 'Giá nhựa theo tổng số nhựa của đơn:',
    tierUnderPrefix: 'Dưới',
    tierFromPrefix: 'Từ',
    tierPlasticSuffix: 'nhựa:',
    perGramFull: 'gam',
    tierFootnote:
      'Một giá nhựa áp cho toàn bộ số gram của đơn, tính theo tổng số nhựa của cả đơn kể cả khi bạn đặt nhiều mẫu hoặc nhiều sản phẩm.',
    step3Title: 'Chọn 1 profile in',
    step3Desc:
      'Một mẫu trên MakerWorld thường có nhiều profile (file in): bản đầy đủ, bản thu nhỏ, từng chi tiết riêng… Mỗi profile có giá riêng trong bảng tính giá ở trên.',
    step3Bullet1Before: 'Chọn',
    step3Bullet1Bold1: '1 profile chuẩn',
    step3Bullet1Mid: 'bạn muốn in. Giá tính theo profile bạn chọn,',
    step3Bullet1Bold2: 'không phải cộng tất cả',
    step3Bullet2Before: 'Profile có nhãn',
    step3Bullet2After:
      'là profile được nhiều người in và đánh giá tốt nhất. Nếu chưa biết chọn, hãy chọn profile này.',
    step3Bullet3: 'Ghi lại tên profile để gửi cho shop ở bước sau.',
    step4Title: 'Nhắn tin cho shop',
    step4Desc:
      'Bấm nút bên dưới để mở Messenger nhắn tin cho shop, gửi link mẫu, tên profile và màu bạn muốn. Nhắn tin trực tiếp để nhận báo giá và ưu đãi thêm cho mẫu.',
    notesTitle: 'Lưu ý',
    note1: 'Giá trên đã bao gồm in và gỡ sản phẩm thô.',
    note2:
      'Chưa bao gồm xử lý chi tiết và lắp ghép với các mẫu có độ khó cao.',
    note3: 'Chưa bao gồm phí ship.',
    note4Prefix:
      'Khách hàng in theo yêu cầu cần thanh toán trước toàn bộ chi phí. Đơn từ',
    note4Mid: 'nhựa chỉ cần cọc trước',
    workshopTitle: 'Xưởng in 3D theo yêu cầu ở Nha Trang',
    workshopP1Before: 'HMWorkshop in trực tiếp tại xưởng ở',
    workshopP1After:
      'bằng máy in 3D Bambu Lab, nên bạn biết rõ giá từ đầu và nhận sản phẩm đúng như mẫu. Khách ở Nha Trang có thể nhắn tin hẹn nhận tại xưởng, khách ở tỉnh khác shop gửi giao hàng toàn quốc.',
    workshopP2Prefix: 'Shop nhận in 3D cho khách khắp Khánh Hòa:',
    workshopP2Suffix:
      'Bạn đặt online, sản phẩm in xong được gửi tận nơi.',
    feature1Title: 'Nhựa PETG bền',
    feature1Desc:
      'Dẻo dai, chịu nhiệt tốt hơn PLA, dùng được cả cho đồ dùng hằng ngày. Nhiều màu để chọn.',
    feature2Title: 'Giá minh bạch',
    feature2Prefix: 'Nhựa từ',
    feature2Mid: 'theo số lượng, máy in',
    feature2Suffix: 'Dán link là thấy giá, không phải chờ báo giá.',
    feature3Title: 'In gì cũng được',
    feature3Desc:
      'Mô hình game, Minecraft, móc khóa, đèn ngủ, đồ decor, quà tặng, đồ cosplay và phụ kiện theo yêu cầu.',
    faqTitle: 'Câu hỏi thường gặp',
    addressTitle: 'Địa chỉ xưởng',
    phoneZaloLabel: 'Điện thoại/Zalo:',
    mapsLink: 'Xem đường đi trên Google Maps',
    mapIframeTitle: 'Bản đồ xưởng HMWorkshop tại Nha Trang'
  },
  contact: {
    badge: 'Liên hệ với chúng tôi',
    title: 'Hãy kể cho chúng tôi nghe ý tưởng của bạn',
    subtitle:
      'Chúng tôi luôn sẵn sàng lắng nghe và biến ý tưởng của bạn thành những sản phẩm in 3D độc đáo',
    infoTitle: 'Thông tin liên hệ',
    infoSubtitle:
      'Liên hệ trực tiếp với chúng tôi qua các kênh sau để được tư vấn nhanh nhất:',
    quickTitle: 'Liên hệ nhanh',
    quickDesc:
      'Bạn đã có ý tưởng cụ thể? Liên hệ ngay để được tư vấn và báo giá!',
    callNow: 'Gọi ngay',
    quickFootnote:
      'Xem quá trình in 3D · Mẫu in 3D mới nhất · Tư vấn & báo giá trực tiếp',
    addressLabel: 'Địa chỉ',
    addressValue: 'Phước Đồng, Nam Nha Trang, Khánh Hòa',
    phoneLabel: 'Điện thoại',
    emailLabel: 'Email',
    hoursLabel: 'Giờ làm việc',
    hoursWeekday: 'Thứ 2 - Thứ 6: 9:00 - 18:00',
    hoursWeekend: 'Thứ 7 - Chủ nhật: 9:00 - 17:00',
    faqTitle: 'Câu hỏi thường gặp',
    faqSubtitle: 'Một số câu hỏi khách hàng thường quan tâm',
    faqs: [
      {
        q: 'Thời gian hoàn thành đơn hàng?',
        a: 'Thời gian hoàn thành phụ thuộc vào độ phức tạp của sản phẩm, thường từ 3-14 ngày làm việc.'
      },
      {
        q: 'Có nhận đặt hàng theo yêu cầu không?',
        a: 'Có! Chúng tôi nhận đặt hàng theo yêu cầu riêng. Hãy mô tả ý tưởng và chúng tôi sẽ báo giá cho bạn.'
      },
      {
        q: 'Phương thức thanh toán?',
        a: 'Chúng tôi nhận thanh toán qua chuyển khoản ngân hàng, ví điện tử hoặc tiền mặt khi giao hàng.'
      },
      {
        q: 'Có giao hàng toàn quốc không?',
        a: 'Có! Chúng tôi giao hàng toàn quốc qua các đơn vị vận chuyển uy tín với phí ship hợp lý.'
      }
    ]
  },
  feedbacks: {
    title: 'Feedback thực tế',
    subtitle:
      'Những hình ảnh và cảm nhận từ khách hàng đã tin tưởng HMWorkshop.',
    empty: 'Chưa có feedback nào.',
    photoWallTitle: 'Ảnh thực tế từ khách',
    photoWallSubtitle:
      'Hình ảnh và tin nhắn khách hàng gửi về sau khi nhận hàng.',
    photosUnit: 'ảnh',
    customerRole: 'Khách hàng HMWorkshop',
    viewPhotos: 'Xem ảnh →',
    modalPhotosUnit: 'hình ảnh'
  },
  loading: {
    text: 'Đang tải...'
  }
}

const ru: typeof vi = {
  langSwitcher: {
    ariaLabel: 'Переключить язык',
    viLabel: 'Tiếng Việt',
    enLabel: 'English',
    ruLabel: 'Русский'
  },
  theme: {
    toLight: 'Переключить на светлую тему',
    toDark: 'Переключить на тёмную тему',
    lightTitle: 'Светлая тема',
    darkTitle: 'Тёмная тема'
  },
  header: {
    home: 'Главная',
    products: 'Каталог',
    feedbacks: 'Отзывы',
    gacha: 'Гача',
    contact: 'Контакты',
    customPrint: 'Печать на заказ'
  },
  footer: {
    tagline:
      'Мастерская 3D-печати на заказ в Нячанге. Подарки, ночники, декор и любые ваши идеи в реальности.',
    productsHeading: 'Каталог',
    collection: 'Все товары',
    customOrder: 'Печать на заказ',
    brandHeading: 'Мастерская',
    contact: 'Контакты',
    connectHeading: 'Связаться с нами',
    address: 'Фыокдонг, Южный Нячанг, Кханьхоа',
    facebookLink: 'HMWorkshop на Facebook',
    copyright:
      '© 2025 HMWorkshop. Создаём уникальные вещи для особенных людей.'
  },
  floatingContact: {
    dialogLabel: 'Чат с HMWorkshop в Messenger',
    messengerSubtitle: 'Написать в Messenger',
    closeChat: 'Закрыть чат',
    greeting: 'Здравствуйте! Чем HMWorkshop может вам помочь?',
    quickReplies: [
      'Хочу узнать цену 3D-печати на заказ',
      'Есть ли готовые модели в наличии?',
      'Помогите выбрать цвет пластика'
    ],
    inputPlaceholder: 'Введите сообщение...',
    inputAriaLabel: 'Сообщение',
    sendAriaLabel: 'Отправить в Messenger',
    footerNote: 'Сообщение откроется в Messenger для отправки в мастерскую.',
    zaloAria: 'Написать в Zalo',
    zaloLabel: 'Чат в Zalo',
    messengerAria: 'Написать в Messenger',
    messengerLabel: 'Чат в Messenger'
  },
  orderButton: {
    message: 'Написать'
  },
  home: {
    locationBadge: 'Мастерская 3D-печати на заказ в Нячанге',
    heroTitleLine1: '3D-печать на заказ',
    heroTitleLine2: '× Мастерская в Нячанге',
    heroDescription:
      'Мастерская 3D-печати в Нячанге: фигурки, подарки, брелоки, ночники и декор из прочного пластика PETG.',
    heroPrimaryCta: 'Смотреть каталог',
    featuredHeading: 'Готовые модели',
    featuredDesc:
      'Каждое изделие печатается индивидуально — можно изменить цвет, размер и добавить персональные детали.',
    viewAll: 'Смотреть все',
    marquee: [
      '3D-ПЕЧАТЬ',
      'НЯЧАНГ',
      'ПЕРСОНАЛИЗАЦИЯ',
      'УНИКАЛЬНО',
      'НЕ МАСС-МАРКЕТ',
      'HMWorkshop',
      'НА ЗАКАЗ',
      'ПОДАРКИ СО СМЫСЛОМ',
      'АККУРАТНАЯ РАБОТА'
    ]
  },
  calculator: {
    title: 'Быстрый расчёт цены',
    subtitle: 'Вставьте ссылку на MakerWorld или введите вес пластика и время печати',
    tabAriaLabel: 'Способ расчёта',
    tabLink: 'Ссылка MakerWorld',
    tabManual: 'Вес и время вручную',
    plasticLabel: 'Пластик (г)',
    plasticPlaceholder: 'Напр.: 250',
    hoursLabel: 'Часы',
    hoursPlaceholder: 'Напр.: 5',
    minutesLabel: 'Минуты',
    minutesPlaceholder: 'Напр.: 30',
    quantityLabel: 'Кол-во',
    quantityShort: 'Шт',
    quantityTitle: 'Количество копий одной модели',
    estimatedPrice: 'Ориентировочная цена',
    piecesUnit: 'шт.',
    slicerHint:
      'Возьмите вес пластика (в граммах) и время печати из слайсера (Bambu Studio, Orca…), расчёт для пластика PETG.',
    linkAriaLabel: 'Ссылка на модель MakerWorld',
    linkPlaceholder: 'https://makerworld.com/en/models/...',
    calculateBtn: 'Рассчитать',
    fetchError: 'Не удалось получить данные с MakerWorld.',
    printFilesSuffix: 'проф.',
    resetTitle: 'Рассчитать другую модель',
    recommendedBadge: 'Рекомендуем',
    mostPrintedPrefix: 'Самый популярный',
    printsUnit: 'печатей',
    profileNoticeBold:
      'Выберите 1 нужный профиль — цена считается только за выбранный профиль, НЕ за все сразу.',
    convertedPrefix: 'Пересчитано из',
    convertedSuffix: 'в PETG.',
    postProcessingNote:
      'При необходимости может добавиться стоимость постобработки. При заказе нескольких изделий скидка считается по общему весу пластика.',
    ctaNote:
      'Напишите нам напрямую для точного расчёта и дополнительной скидки на заказ.',
    priceFromPrefix: 'Цена печати от',
    priceFromSuffix: 'пластика',
    shippingExcluded: 'Без учёта доставки.',
    detailsBtn: 'Подробнее',
    priceTableTitle: 'Прайс-лист 3D-печати',
    colTotalPlastic: 'Общий вес заказа',
    colPlasticPrice: 'Цена пластика',
    underPrefix: 'До',
    fromPrefix: 'От',
    machineHourLabel: 'Время работы принтера',
    perHourUnit: 'ч',
    perGramUnit: 'г',
    formulaNote: 'Цена = пластик + время печати, округление до 1.000đ.',
    petgNote: 'Пластик PETG.',
    depositRulePrefix: 'Для заказов от',
    depositRuleMid: 'пластика предоплата всего',
    breakdownPlastic: 'Пластик:',
    breakdownPrint: 'Печать:',
    breakdownHoursUnit: 'ч',
    breakdownTotal: 'Итого',
    breakdownRounded: '(округл.)',
    breakdownEach: 'За 1 шт. примерно',
    depositCalloutPrefix: 'Для заказов от',
    depositCalloutMid: 'пластика достаточно предоплаты',
    depositCalloutSuffix: ', остаток — при получении.',
    minOrderPrefix: 'Минимальный заказ на печать — от',
    minOrderMid: ', поэтому нужно заказать минимум',
    minOrderItems: 'шт. этой модели',
    fullPrepayUnder200g:
      'Для заказов до 200 г пластика требуется 100% предоплата перед печатью.'
  },
  products: {
    headingLine1: 'Коллекция',
    headingLine2: 'Уникальных работ',
    subtitle:
      'Точная послойная 3D-печать и аккуратная отделка каждой детали. Любую модель можно настроить под вас.',
    countSuffix: 'товаров',
    pagePrefix: 'Стр.',
    noProductsCount: 'Нет товаров',
    prevPage: 'Назад',
    nextPage: 'Далее',
    emptyTitle: 'Ничего не найдено',
    emptyDesc: 'По выбранным фильтрам товаров не найдено.',
    viewAllBtn: 'Показать все товары',
    searchPlaceholder: 'Поиск товаров...',
    categoriesHeading: 'Категории',
    resetFilters: 'Сбросить',
    filterBtn: 'Фильтры',
    filterSheetTitle: 'Фильтр товаров',
    viewDetails: 'Подробнее',
    outOfStock: 'Нет в наличии',
    secondImageAlt: 'фото 2'
  },
  productDetail: {
    home: 'Главная',
    products: 'Каталог',
    backToList: 'Назад в каталог',
    copySuccess: 'Ссылка скопирована',
    copiedTitle: 'Скопировано',
    copyTitle: 'Скопировать ссылку',
    colorLabel: 'Цвет:',
    colorValue: 'На выбор по запросу',
    orderBtn: 'Заказать',
    badgeCustom: 'На заказ',
    badgePrecision: 'Точная 3D-печать',
    badgeUnique: 'Уникально',
    relatedHeading: 'Похожие товары',
    relatedSubheading: 'Другие модели из этой категории',
    viewMoreIn: 'Смотреть ещё в',
    notFoundTitle: 'Товар не найден',
    notFoundDesc: 'Запрашиваемый товар не существует или был удалён.',
    viewAllProducts: 'Смотреть все товары',
    backHome: 'На главную'
  },
  customPrint: {
    badge: '3D-печать на заказ',
    title: '3D-печать на заказ в Нячанге, Кханьхоа',
    intro:
      'HMWorkshop — мастерская 3D-печати в Нячанге. Печатаем фигурки, подарки, ночники, декор и полезные вещи по вашим моделям. Выберите модель на MakerWorld, узнайте цену прямо здесь и напишите нам в Messenger.',
    step1Title: 'Найдите модель и скопируйте ссылку',
    step1Desc:
      'Откройте MakerWorld (бесплатный каталог 3D-моделей), найдите нужную модель и скопируйте ссылку на её страницу.',
    openMakerWorld: 'Открыть MakerWorld',
    step2Title: 'Вставьте ссылку для расчёта цены',
    step2Desc:
      'Вставьте ссылку с MakerWorld в поле ниже — ориентировочная цена появится сразу.',
    pricePartsTitle: 'Цена печати состоит из 3 частей:',
    pricePart1: 'Пластик: вес PETG в граммах × тариф из таблицы ниже.',
    pricePart2Prefix: 'Время принтера:',
    pricePart2Suffix: 'печати, не зависит от объёма заказа.',
    pricePart3: 'Фурнитура (шнурки, кликеры и т.д.), если требуется.',
    priceExamplePrefix:
      'Итог округляется до 1.000đ. Пример: 100 г пластика и 5 ч печати =',
    tierTitle: 'Тариф на пластик от общего веса заказа:',
    tierUnderPrefix: 'До',
    tierFromPrefix: 'От',
    tierPlasticSuffix: 'пластика:',
    perGramFull: 'г',
    tierFootnote:
      'Один тариф применяется ко всему весу заказа — даже если вы заказываете несколько разных моделей.',
    step3Title: 'Выберите 1 профиль печати',
    step3Desc:
      'У одной модели на MakerWorld часто есть несколько профилей (файлов печати): полная версия, мини-версия, отдельные детали… У каждого профиля своя цена в калькуляторе выше.',
    step3Bullet1Before: 'Выберите',
    step3Bullet1Bold1: '1 нужный профиль',
    step3Bullet1Mid: 'для печати. Цена считается по выбранному профилю,',
    step3Bullet1Bold2: 'а не суммируется за все',
    step3Bullet2Before: 'Профиль с меткой',
    step3Bullet2After:
      '— самый популярный и проверенный. Если сомневаетесь, выбирайте его.',
    step3Bullet3: 'Запомните название профиля, чтобы отправить его нам.',
    step4Title: 'Напишите нам',
    step4Desc:
      'Нажмите кнопку ниже, чтобы открыть Messenger, отправьте ссылку на модель, название профиля и желаемый цвет. Напишите напрямую для точной цены и скидки.',
    notesTitle: 'Важно знать',
    note1: 'В цену включена печать и первичное снятие поддержек.',
    note2:
      'Дополнительная постобработка и сложная сборка оплачиваются отдельно.',
    note3: 'Доставка оплачивается отдельно.',
    note4Prefix:
      'Для заказов на печать требуется полная предоплата. Для заказов от',
    note4Mid: 'пластика — предоплата всего',
    workshopTitle: 'Мастерская 3D-печати в Нячанге',
    workshopP1Before: 'HMWorkshop печатает напрямую в мастерской по адресу',
    workshopP1After:
      'на 3D-принтерах Bambu Lab — прозрачная цена с самого начала и аккуратное качество. В Нячанге можно забрать в мастерской, по Вьетнаму отправляем доставкой.',
    workshopP2Prefix: 'Принимаем заказы по всей провинции Кханьхоа:',
    workshopP2Suffix: 'Оформите онлайн — доставим готовое изделие прямо к вам.',
    feature1Title: 'Прочный PETG',
    feature1Desc:
      'Прочнее и термостойче PLA, подходит для повседневных вещей и декора. Большой выбор цветов.',
    feature2Title: 'Прозрачная цена',
    feature2Prefix: 'Пластик от',
    feature2Mid: 'в зависимости от веса, принтер',
    feature2Suffix: 'Вставьте ссылку и сразу увидите цену.',
    feature3Title: 'Печатаем почти всё',
    feature3Desc:
      'Игровые фигурки, Minecraft, брелоки, ночники, декор, подарки, косплей-реквизит и аксессуары на заказ.',
    faqTitle: 'Частые вопросы',
    addressTitle: 'Адрес мастерской',
    phoneZaloLabel: 'Телефон / Zalo:',
    mapsLink: 'Открыть маршрут в Google Maps',
    mapIframeTitle: 'Карта мастерской HMWorkshop в Нячанге'
  },
  contact: {
    badge: 'Свяжитесь с нами',
    title: 'Расскажите нам о вашей идее',
    subtitle:
      'Мы всегда готовы выслушать и превратить вашу идею в уникальное изделие на 3D-принтере',
    infoTitle: 'Контактная информация',
    infoSubtitle:
      'Свяжитесь с нами удобным способом для быстрой консультации:',
    quickTitle: 'Быстрая связь',
    quickDesc:
      'Уже есть идея? Напишите или позвоните для консультации и расчёта цены!',
    callNow: 'Позвонить',
    quickFootnote:
      'Процесс 3D-печати · Новые модели · Консультация и расчёт напрямую',
    addressLabel: 'Адрес',
    addressValue: 'Фыокдонг, Южный Нячанг, Кханьхоа',
    phoneLabel: 'Телефон',
    emailLabel: 'Email',
    hoursLabel: 'Часы работы',
    hoursWeekday: 'Пн – Пт: 9:00 – 18:00',
    hoursWeekend: 'Сб – Вс: 9:00 – 17:00',
    faqTitle: 'Частые вопросы',
    faqSubtitle: 'Ответы на популярные вопросы клиентов',
    faqs: [
      {
        q: 'Сколько времени занимает выполнение заказа?',
        a: 'Срок зависит от сложности модели и обычно составляет от 3 до 14 рабочих дней.'
      },
      {
        q: 'Можно ли заказать печать по своему проекту?',
        a: 'Да! Мы принимаем индивидуальные заказы. Опишите идею или пришлите ссылку/файл — мы рассчитаем стоимость.'
      },
      {
        q: 'Какие способы оплаты доступны?',
        a: 'Банковский перевод, электронные кошельки или наличные при получении.'
      },
      {
        q: 'Есть ли доставка по Вьетнаму?',
        a: 'Да! Доставляем по всему Вьетнаму надёжными службами доставки по разумным тарифам.'
      }
    ]
  },
  feedbacks: {
    title: 'Отзывы клиентов',
    subtitle: 'Реальные фотографии и впечатления клиентов HMWorkshop.',
    empty: 'Отзывов пока нет.',
    photoWallTitle: 'Фото от клиентов',
    photoWallSubtitle: 'Фотографии и сообщения после получения заказов.',
    photosUnit: 'фото',
    customerRole: 'Клиент HMWorkshop',
    viewPhotos: 'Смотреть фото →',
    modalPhotosUnit: 'фото'
  },
  loading: {
    text: 'Загрузка...'
  }
}

const en: typeof vi = {
  langSwitcher: {
    ariaLabel: 'Switch language',
    viLabel: 'Tiếng Việt',
    enLabel: 'English',
    ruLabel: 'Русский'
  },
  theme: {
    toLight: 'Switch to light mode',
    toDark: 'Switch to dark mode',
    lightTitle: 'Light mode',
    darkTitle: 'Dark mode'
  },
  header: {
    home: 'Home',
    products: 'Products',
    feedbacks: 'Reviews',
    gacha: 'Gacha',
    contact: 'Contact',
    customPrint: 'Custom 3D Print'
  },
  footer: {
    tagline:
      'Custom 3D printing workshop in Nha Trang, Vietnam. Gifts, night lamps, decor and any custom idea brought to life.',
    productsHeading: 'Products',
    collection: 'Collection',
    customOrder: 'Custom 3D Print',
    brandHeading: 'Workshop',
    contact: 'Contact',
    connectHeading: 'Connect',
    address: 'Phuoc Dong, South Nha Trang, Khanh Hoa',
    facebookLink: 'HMWorkshop on Facebook',
    copyright:
      '© 2025 HMWorkshop. Crafting one-of-a-kind pieces for unique people.'
  },
  floatingContact: {
    dialogLabel: 'Chat with HMWorkshop on Messenger',
    messengerSubtitle: 'Chat via Messenger',
    closeChat: 'Close chat',
    greeting: 'Hi! How can HMWorkshop help you today?',
    quickReplies: [
      'I want a quote for custom 3D printing',
      'Are ready-made models in stock?',
      'Help me choose filament colors'
    ],
    inputPlaceholder: 'Type a message...',
    inputAriaLabel: 'Message',
    sendAriaLabel: 'Send via Messenger',
    footerNote: 'Your message will open in Messenger to send to the shop.',
    zaloAria: 'Chat on Zalo',
    zaloLabel: 'Chat on Zalo',
    messengerAria: 'Chat on Messenger',
    messengerLabel: 'Messenger'
  },
  orderButton: {
    message: 'Message us'
  },
  home: {
    locationBadge: 'Custom 3D printing workshop in Nha Trang',
    heroTitleLine1: 'Custom 3D Printing',
    heroTitleLine2: '× Workshop in Nha Trang',
    heroDescription:
      'Custom 3D printing studio in Nha Trang, Vietnam: figurines, gifts, keychains, night lamps and decor printed in durable PETG.',
    heroPrimaryCta: 'Browse products',
    featuredHeading: 'Ready-made models',
    featuredDesc:
      'Every piece is printed to order — customizable colors, sizes and personal touches.',
    viewAll: 'View all',
    marquee: [
      '3D PRINTING',
      'NHA TRANG',
      'PERSONALIZED',
      'ONE OF A KIND',
      'NOT MASS-PRODUCED',
      'HMWorkshop',
      'CUSTOM MADE',
      'MEANINGFUL GIFTS',
      'FINE FINISH'
    ]
  },
  calculator: {
    title: 'Instant print price calculator',
    subtitle: 'Paste a MakerWorld link or enter filament weight and print time',
    tabAriaLabel: 'Pricing method',
    tabLink: 'MakerWorld link',
    tabManual: 'Manual weight & time',
    plasticLabel: 'Filament (g)',
    plasticPlaceholder: 'e.g. 250',
    hoursLabel: 'Hours',
    hoursPlaceholder: 'e.g. 5',
    minutesLabel: 'Minutes',
    minutesPlaceholder: 'e.g. 30',
    quantityLabel: 'Qty',
    quantityShort: 'Qty',
    quantityTitle: 'Number of copies of the same model',
    estimatedPrice: 'Estimated print price',
    piecesUnit: 'pcs',
    slicerHint:
      'Use filament grams and print time from your slicer (Bambu Studio, Orca…), calculated for PETG.',
    linkAriaLabel: 'MakerWorld model URL',
    linkPlaceholder: 'https://makerworld.com/en/models/...',
    calculateBtn: 'Calculate',
    fetchError: 'Could not load model data from MakerWorld.',
    printFilesSuffix: 'profiles',
    resetTitle: 'Calculate another model',
    recommendedBadge: 'Recommended',
    mostPrintedPrefix: 'Most printed',
    printsUnit: 'prints',
    profileNoticeBold:
      'Pick 1 print profile you want — price is for that profile only, NOT all profiles combined.',
    convertedPrefix: 'Converted from',
    convertedSuffix: 'to PETG.',
    postProcessingNote:
      'Extra post-processing may apply if requested. Multi-item orders use the combined filament weight tier.',
    ctaNote:
      'Message us directly for an exact quote and extra discounts on your order.',
    priceFromPrefix: 'Printing from',
    priceFromSuffix: 'filament',
    shippingExcluded: 'Shipping not included.',
    detailsBtn: 'Details',
    priceTableTitle: '3D Printing Price Table',
    colTotalPlastic: 'Total order filament',
    colPlasticPrice: 'Filament rate',
    underPrefix: 'Under',
    fromPrefix: 'From',
    machineHourLabel: 'Printer time',
    perHourUnit: 'h',
    perGramUnit: 'g',
    formulaNote: 'Price = filament + print time, rounded to 1,000đ.',
    petgNote: 'PETG filament.',
    depositRulePrefix: 'Orders from',
    depositRuleMid: 'filament require only a',
    breakdownPlastic: 'Filament:',
    breakdownPrint: 'Print time:',
    breakdownHoursUnit: 'h',
    breakdownTotal: 'Total',
    breakdownRounded: '(rounded)',
    breakdownEach: 'Approx. per item',
    depositCalloutPrefix: 'Orders from',
    depositCalloutMid: 'filament only need a',
    depositCalloutSuffix: ' deposit, pay the rest on delivery.',
    minOrderPrefix: 'Minimum custom order is',
    minOrderMid: ', so you need at least',
    minOrderItems: 'pcs of this item',
    fullPrepayUnder200g:
      'Orders under 200 g require 100% upfront payment before printing.'
  },
  products: {
    headingLine1: 'Unique',
    headingLine2: 'Collection',
    subtitle:
      'Precise 3D-printed layers and careful finishing. Every model can be customized to make it yours.',
    countSuffix: 'products',
    pagePrefix: 'Page',
    noProductsCount: 'No products',
    prevPage: 'Prev',
    nextPage: 'Next',
    emptyTitle: 'No results',
    emptyDesc: 'No products matched your current filter.',
    viewAllBtn: 'View all products',
    searchPlaceholder: 'Search products...',
    categoriesHeading: 'Categories',
    resetFilters: 'Reset',
    filterBtn: 'Filters',
    filterSheetTitle: 'Filter products',
    viewDetails: 'View details',
    outOfStock: 'Out of stock',
    secondImageAlt: 'photo 2'
  },
  productDetail: {
    home: 'Home',
    products: 'Products',
    backToList: 'Back to catalog',
    copySuccess: 'Link copied to clipboard',
    copiedTitle: 'Copied',
    copyTitle: 'Copy link',
    colorLabel: 'Color:',
    colorValue: 'Customizable on request',
    orderBtn: 'Order now',
    badgeCustom: 'Custom made',
    badgePrecision: 'Precision 3D print',
    badgeUnique: 'One of a kind',
    relatedHeading: 'Related products',
    relatedSubheading: 'More items in this category',
    viewMoreIn: 'See more in',
    notFoundTitle: 'Product not found',
    notFoundDesc: 'The product you are looking for does not exist or was removed.',
    viewAllProducts: 'View all products',
    backHome: 'Back to home'
  },
  customPrint: {
    badge: 'Custom 3D Printing',
    title: 'Custom 3D Printing in Nha Trang, Khanh Hoa',
    intro:
      'HMWorkshop is a 3D printing studio in Nha Trang for figurines, gifts, night lamps, decor and practical parts. Pick a model on MakerWorld, check the price right here, and message us on Messenger.',
    step1Title: 'Find a model & copy the link',
    step1Desc:
      'Browse MakerWorld (a free 3D model library), find what you want to print, and copy the model page URL.',
    openMakerWorld: 'Open MakerWorld',
    step2Title: 'Paste the link to see the price',
    step2Desc:
      'Paste your MakerWorld link below to get an instant price estimate.',
    pricePartsTitle: 'Print pricing has 3 parts:',
    pricePart1: 'Filament: PETG grams × tier rate from the table below.',
    pricePart2Prefix: 'Printer time:',
    pricePart2Suffix: 'fixed regardless of quantity.',
    pricePart3: 'Accessories (keychain cords, clicker switches…) if needed.',
    priceExamplePrefix:
      'Total is rounded to 1,000đ. Example: 100 g filament, 5 h print =',
    tierTitle: 'Filament rate by total order weight:',
    tierUnderPrefix: 'Under',
    tierFromPrefix: 'From',
    tierPlasticSuffix: 'filament:',
    perGramFull: 'g',
    tierFootnote:
      'One rate applies to the entire order weight, even when combining multiple models or items.',
    step3Title: 'Choose 1 print profile',
    step3Desc:
      'A MakerWorld model often includes several print profiles (full version, mini version, separate parts…). Each profile has its own price above.',
    step3Bullet1Before: 'Pick',
    step3Bullet1Bold1: '1 print profile',
    step3Bullet1Mid: 'you want. You only pay for that profile,',
    step3Bullet1Bold2: 'not all of them combined',
    step3Bullet2Before: 'The profile labeled',
    step3Bullet2After:
      'is the most printed and highest-rated. If unsure, choose this one.',
    step3Bullet3: 'Note the profile name to send to us in the next step.',
    step4Title: 'Message the workshop',
    step4Desc:
      'Click below to message us on Messenger with your model link, profile name and preferred colors for final confirmation and discounts.',
    notesTitle: 'Good to know',
    note1: 'Price includes 3D printing and basic support removal.',
    note2: 'Detailed post-processing and complex assembly are quoted separately.',
    note3: 'Shipping is charged separately.',
    note4Prefix:
      'Custom orders require full upfront payment. Orders from',
    note4Mid: 'filament only need a',
    workshopTitle: '3D Printing Workshop in Nha Trang',
    workshopP1Before: 'HMWorkshop prints in-house at',
    workshopP1After:
      'on Bambu Lab 3D printers for transparent pricing and reliable quality. Local pickup in Nha Trang or nationwide shipping across Vietnam.',
    workshopP2Prefix: 'Serving all of Khanh Hoa:',
    workshopP2Suffix: 'Order online and have your prints delivered to your door.',
    feature1Title: 'Durable PETG',
    feature1Desc:
      'Stronger and more heat-resistant than PLA — ideal for Nha Trang weather and everyday items. Many colors available.',
    feature2Title: 'Transparent pricing',
    feature2Prefix: 'Filament from',
    feature2Mid: 'by weight, printer time',
    feature2Suffix: 'Paste a link for an instant quote — no waiting.',
    feature3Title: 'Print almost anything',
    feature3Desc:
      'Game figurines, Minecraft models, keychains, night lamps, decor, custom gifts, cosplay props and useful parts.',
    faqTitle: 'Frequently Asked Questions',
    addressTitle: 'Workshop Location',
    phoneZaloLabel: 'Phone / Zalo:',
    mapsLink: 'Open directions in Google Maps',
    mapIframeTitle: 'HMWorkshop location map in Nha Trang'
  },
  contact: {
    badge: 'Contact us',
    title: 'Tell us about your idea',
    subtitle:
      'We are ready to listen and turn your idea into a custom 3D-printed piece',
    infoTitle: 'Contact information',
    infoSubtitle:
      'Reach out directly through any channel below for the fastest reply:',
    quickTitle: 'Quick contact',
    quickDesc:
      'Already have a model or idea? Contact us now for advice and a quote!',
    callNow: 'Call now',
    quickFootnote:
      '3D printing process · Latest models · Direct consultation & quotes',
    addressLabel: 'Address',
    addressValue: 'Phuoc Dong, South Nha Trang, Khanh Hoa',
    phoneLabel: 'Phone',
    emailLabel: 'Email',
    hoursLabel: 'Opening hours',
    hoursWeekday: 'Mon – Fri: 9:00 – 18:00',
    hoursWeekend: 'Sat – Sun: 9:00 – 17:00',
    faqTitle: 'Frequently Asked Questions',
    faqSubtitle: 'Common questions from our customers',
    faqs: [
      {
        q: 'How long does an order take?',
        a: 'Turnaround depends on model size and complexity, typically 3–14 business days.'
      },
      {
        q: 'Do you accept custom 3D printing orders?',
        a: 'Yes! Share your MakerWorld link, STL/3MF file, or idea and we will quote it for you.'
      },
      {
        q: 'What payment methods do you accept?',
        a: 'Bank transfer, e-wallets, or cash on delivery (where applicable).'
      },
      {
        q: 'Do you ship nationwide in Vietnam?',
        a: 'Yes! We ship across Vietnam via reliable couriers at reasonable rates.'
      }
    ]
  },
  feedbacks: {
    title: 'Customer Reviews',
    subtitle: 'Real photos and feedback from HMWorkshop customers.',
    empty: 'No reviews yet.',
    photoWallTitle: 'Customer Photos',
    photoWallSubtitle: 'Photos and messages shared after receiving orders.',
    photosUnit: 'photos',
    customerRole: 'HMWorkshop Customer',
    viewPhotos: 'View photos →',
    modalPhotosUnit: 'photos'
  },
  loading: {
    text: 'Loading...'
  }
}

export type Dictionary = typeof vi

const DICTIONARIES: Record<Locale, Dictionary> = { vi, en, ru }

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale] ?? vi
}
