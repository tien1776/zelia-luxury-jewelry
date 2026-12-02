// Prices are plain numbers so the cart can do arithmetic; everything the
// customer reads goes through money() for the Vietnamese thousands dot.
export const money = (value) => `$${value.toLocaleString('vi-VN')}`

// Shared visibility rule for products and categories. Anything without an
// explicit `false` is treated as visible, so older stored records keep working.
export const isVisible = (entry) => entry.visible !== false

// One pass instead of filtering the whole catalog once per category.
export const countByCategory = (products) =>
  products.reduce((counts, product) => {
    const name = product.category
    counts[name] = (counts[name] ?? 0) + 1
    return counts
  }, {})

// Checkout estimates for the Antwerp maison. Jewellery is standard-rated in
// Belgium (21%); this is a demo figure, so keep the rate in one place.
export const TAX_RATE = 0.21
export const FREE_SHIPPING = 300
export const SHIPPING_FEE = 15
export const taxOf = (amount) => Math.round(amount * TAX_RATE)
export const shippingOf = (amount) => (amount >= FREE_SHIPPING ? 0 : SHIPPING_FEE)

export const navLinks = [
  { label: 'Trang chủ', href: '#top' },
  { label: 'Về Zélia', href: '#maison' },
  { label: 'Danh mục', href: '#categories' },
  { label: 'Bộ sưu tập', href: '#collection' },
  { label: 'Đánh giá', href: '#reviews' },
]

export const heroLabels = ['Vượt thời gian', 'Tinh xảo', 'Bền bỉ', 'Thuần khiết']

export const PRODUCT_SLOTS = [
  { id: 'signature', label: 'Ảnh chủ đạo' },
  { id: 'collection', label: 'Bộ sưu tập' },
  { id: 'shelf', label: 'Kệ sản phẩm' },
  { id: 'bestseller', label: 'Bán chạy' },
]

export const imageOptions = [
  { value: '/images/collection-rings.jpg', label: 'Nhẫn vàng trên đá than' },
  { value: '/images/collection-necklaces.jpg', label: 'Dây chuyền trên vải tối' },
  { value: '/images/collection-earrings.jpg', label: 'Bông tai vàng' },
  { value: '/images/product-ring.jpg', label: 'Nhẫn kim cương' },
  { value: '/images/product-pendant.jpg', label: 'Mặt dây chuyền' },
  { value: '/images/product-bracelet.jpg', label: 'Lắc tay đá quý' },
  { value: '/images/product-cuff.jpg', label: 'Vòng tay vàng' },
  { value: '/images/bestseller-product.jpg', label: 'Nhẫn bán chạy' },
  { value: '/images/secondary-bracelet.jpg', label: 'Lắc tay mới' },
  { value: '/images/secondary-necklace.jpg', label: 'Dây chuyền xếp lớp' },
  { value: '/images/secondary-bangles.jpg', label: 'Vòng bangles' },
  { value: '/images/earring-detail.jpg', label: 'Cận cảnh bông tai' },
  { value: '/images/atelier.jpg', label: 'Bàn chế tác' },
  { value: '/images/testimonial.jpg', label: 'Chân dung khách hàng' },
]

// Categories are a first-class list so the landing page can show a category
// section and the admin can rename, hide or reorder them without touching code.
// Products keep a category *name*; renaming a category updates those products.
export const baseCategories = [
  {
    id: 'nhan',
    name: 'Nhẫn',
    description: 'Nhẫn đính hôn, nhẫn cưới và nhẫn tạo khối.',
    image: '/images/collection-rings.jpg',
    visible: true,
  },
  {
    id: 'day-chuyen',
    name: 'Dây chuyền',
    description: 'Mặt dây và chuỗi vàng cho lớp trang sức hằng ngày.',
    image: '/images/collection-necklaces.jpg',
    visible: true,
  },
  {
    id: 'bong-tai',
    name: 'Bông tai',
    description: 'Bông tai dáng rủ và tối giản, nhẹ như hơi thở.',
    image: '/images/collection-earrings.jpg',
    visible: true,
  },
  {
    id: 'lac-tay',
    name: 'Lắc tay',
    description: 'Lắc tay mảnh, đeo riêng hoặc xếp lớp.',
    image: '/images/secondary-bracelet.jpg',
    visible: true,
  },
  {
    id: 'vong-tay',
    name: 'Vòng tay',
    description: 'Vòng tay điêu khắc, đúc nguyên khối.',
    image: '/images/secondary-bangles.jpg',
    visible: true,
  },
]

// Single source of truth. The admin edits a localStorage copy of this array;
// the landing page reads the merged copy through adminStore.getProducts().
export const baseCatalog = [
  {
    id: 'grace-ring',
    name: 'Nhẫn Grace',
    price: 2480,
    category: 'Nhẫn',
    material: 'Vàng 18k tái chế · 0,42ct',
    description:
      'Mẫu được hỏi nhiều nhất của Zélia. Bản nhẫn vàng bản lớn, đính đá thủ công và hoàn thiện mặt trong nhám mờ để đeo nhẹ như không.',
    image: '/images/collection-rings.jpg',
    stock: 12,
    visible: true,
    slots: ['signature', 'bestseller'],
  },
  {
    id: 'baroque-necklace',
    name: 'Dây chuyền Baroque',
    price: 1960,
    category: 'Dây chuyền',
    material: 'Vàng 18k · ngọc trai baroque',
    description:
      'Chuỗi mắt vàng mềm mại, kết thúc bằng một viên ngọc trai baroque nằm ngay dưới xương quai xanh.',
    image: '/images/collection-necklaces.jpg',
    stock: 6,
    visible: true,
    slots: ['signature'],
  },
  {
    id: 'aura-drops',
    name: 'Bông tai Aura',
    price: 489,
    category: 'Bông tai',
    material: 'Vàng 18k · đá nhỏ',
    description:
      'Bông tai nhẹ như hơi thở, bắt sáng và ôm trọn đường cổ mà không cần phô trương.',
    image: '/images/collection-earrings.jpg',
    stock: 24,
    visible: true,
    slots: ['collection'],
  },
  {
    id: 'fluidity-ring',
    name: 'Nhẫn Fluidity',
    price: 589,
    category: 'Nhẫn',
    material: 'Vàng 18k đúc tay',
    description:
      'Dáng vẻ hữu cơ đúc từ một lần rót vàng nóng chảy, rồi hoàn thiện bằng tay trên bàn nguội.',
    image: '/images/product-ring.jpg',
    stock: 18,
    visible: true,
    slots: ['collection'],
  },
  {
    id: 'lumen-bracelet',
    name: 'Lắc tay Lumen',
    price: 1240,
    category: 'Lắc tay',
    material: 'Vàng 18k · 0,18ct',
    description:
      'Chuỗi mắt vàng nối tay, đính ba viên đá lớn dần. Làm để đeo mỗi ngày và không cần tháo ra.',
    image: '/images/secondary-bracelet.jpg',
    stock: 15,
    visible: true,
    slots: ['shelf', 'bestseller'],
  },
  {
    id: 'nocturne-necklace',
    name: 'Dây chuyền Nocturne',
    price: 960,
    category: 'Dây chuyền',
    material: 'Vàng 18k · kim cương',
    description: 'Dây chuyền mảnh với mặt đá nhỏ, nằm gọn dưới xương quai xanh.',
    image: '/images/secondary-necklace.jpg',
    stock: 9,
    visible: true,
    slots: ['shelf'],
  },
  {
    id: 'sculpt-cuff',
    name: 'Vòng tay Sculpt',
    price: 1780,
    category: 'Vòng tay',
    material: 'Vàng 18k đúc nguyên khối',
    description: 'Vòng tay dáng điêu khắc, đúc nguyên khối rồi đánh bóng từng cung.',
    image: '/images/secondary-bangles.jpg',
    stock: 4,
    visible: true,
    slots: ['shelf'],
  },
  {
    id: 'solstice-drops',
    name: 'Bông tai Solstice',
    price: 640,
    category: 'Bông tai',
    material: 'Vàng 18k · kim cương',
    description: 'Bông tai dài với viên đá rủ nhẹ, bắt sáng theo từng cử động.',
    image: '/images/earring-detail.jpg',
    stock: 3,
    visible: true,
    slots: ['shelf'],
  },
]

export const craftPoints = [
  {
    n: '01',
    title: 'Vàng 18k tái chế',
    text: 'Tinh luyện từ một nhà máy duy nhất ở Antwerp, truy xuất được đến từng lô.',
  },
  {
    n: '02',
    title: 'Đá quý không xung đột',
    text: 'Mỗi viên kim cương đều có chứng thư và hồ sơ nguồn gốc riêng.',
  },
  {
    n: '03',
    title: 'Chăm sóc trọn đời',
    text: 'Vệ sinh, chỉnh size và đánh bóng lại, miễn phí, trong suốt thời gian bạn sở hữu.',
  },
]

export const testimonials = [
  {
    quote:
      'Trang sức của tôi chưa bao giờ đặc biệt đến thế. Thiết kế thanh lịch, chế tác tinh xảo và vượt thời gian. Mỗi món đều nhanh chóng trở thành phần yêu thích trong phong cách hằng ngày của tôi.',
    name: 'Minh Thư',
    meta: 'Khách hàng từ 2019',
    initials: 'MT',
    rating: '4.9',
  },
  {
    quote:
      'Tôi đến để xem một chiếc nhẫn và rời đi với món trang sức sẽ trao lại cho con gái mình. Bề mặt phẳng lì đến mức người ta nhận ra nó trước cả viên đá.',
    name: 'Hà Linh',
    meta: 'Khách hàng từ 2021',
    initials: 'HL',
    rating: '5.0',
  },
  {
    quote:
      'Xưởng đã chỉnh lại chiếc nhẫn của bà tôi và đặt lại viên đá mà không làm mất một chi tiết nào. Nó trở về như thể vốn dĩ phải như vậy.',
    name: 'Ngọc Anh',
    meta: 'Khách hàng từ 2016',
    initials: 'NA',
    rating: '4.8',
  },
]

export const footerShop = [
  { label: 'Nhẫn', href: '#categories' },
  { label: 'Dây chuyền', href: '#categories' },
  { label: 'Bông tai', href: '#categories' },
  { label: 'Lắc tay', href: '#categories' },
]

export const footerMaison = [
  { label: 'Câu chuyện', href: '#maison' },
  { label: 'Bộ sưu tập', href: '#collection' },
  { label: 'Chế tác', href: '#craft' },
  { label: 'Tạp chí trang sức', href: '#reviews' },
]
