// Prices are plain numbers so the cart can do arithmetic; everything the
// customer reads goes through money() for the Vietnamese thousands dot.
export const money = (value) => `$${value.toLocaleString('vi-VN')}`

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
  { label: 'Bộ sưu tập', href: '#collection' },
  { label: 'Đánh giá', href: '#reviews' },
]

export const heroLabels = [
  'Vượt thời gian',
  'Tinh xảo',
  'Bền bỉ',
  'Thuần khiết',
]

export const collectionFeature = {
  id: 'grace-ring',
  name: 'Nhẫn Grace',
  price: 2480,
  material: 'Vàng 18k · kim cương cổ',
  description:
    'Nhẫn vàng 18k chạm khắc thủ công, đính một viên kim cương cổ — tuyển từng viên theo cách nó giữ ánh sáng.',
  image: '/images/collection-rings.jpg',
}

export const collectionPieces = [
  {
    id: 'aura-drops',
    name: 'Bông tai Aura',
    price: 489,
    description:
      'Bông tai nhẹ như hơi thở, bắt sáng và ôm trọn đường cổ mà không cần phô trương.',
    image: '/images/collection-earrings.jpg',
  },
  {
    id: 'fluidity-ring',
    name: 'Nhẫn Fluidity',
    price: 589,
    description:
      'Dáng vẻ hữu cơ đúc từ một lần rót vàng nóng chảy, rồi hoàn thiện bằng tay trên bàn nguội.',
    image: '/images/product-ring.jpg',
  },
]

export const collectionShelf = [
  {
    id: 'lumen-bracelet',
    name: 'Lắc tay Lumen',
    price: 1240,
    image: '/images/secondary-bracelet.jpg',
  },
  {
    id: 'nocturne-necklace',
    name: 'Dây chuyền Nocturne',
    price: 960,
    image: '/images/secondary-necklace.jpg',
  },
  {
    id: 'sculpt-cuff',
    name: 'Vòng tay Sculpt',
    price: 1780,
    image: '/images/secondary-bangles.jpg',
  },
  {
    id: 'solstice-drops',
    name: 'Bông tai Solstice',
    price: 640,
    image: '/images/earring-detail.jpg',
  },
]

export const bestSellers = [
  {
    id: 'grace-ring',
    name: 'Nhẫn Grace',
    price: 2480,
    material: 'Vàng 18k tái chế · 0,42ct',
    description:
      'Mẫu được hỏi nhiều nhất của Zélia. Bản nhẫn vàng bản lớn, đính đá thủ công và hoàn thiện mặt trong nhám mờ để đeo nhẹ như không.',
    image: '/images/bestseller-product.jpg',
  },
  {
    id: 'lumen-bracelet',
    name: 'Lắc tay Lumen',
    price: 1240,
    material: 'Vàng 18k · 0,18ct',
    description:
      'Chuỗi mắt vàng nối tay, đính ba viên đá lớn dần. Làm để đeo mỗi ngày và không cần tháo ra.',
    image: '/images/product-cuff.jpg',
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
  { label: 'Nhẫn', href: '#collection' },
  { label: 'Dây chuyền', href: '#collection' },
  { label: 'Bông tai', href: '#collection' },
  { label: 'Lắc tay', href: '#collection' },
]

export const footerMaison = [
  { label: 'Câu chuyện', href: '#maison' },
  { label: 'Bộ sưu tập', href: '#collection' },
  { label: 'Chế tác', href: '#craft' },
  { label: 'Tạp chí trang sức', href: '#reviews' },
]
