<template>
  <div class="page-wrapper" v-if="product">
    <div class="product-detail-page pb-5 mb-5">
      
      <div class="container custom-container pt-3">
        <nav class="small mb-4 breadcrumb-nav">
          <a href="#" class="text-dark text-decoration-none">Trang chủ</a>
          <span class="mx-2 text-muted">›</span>
          <a href="#" class="text-dark text-decoration-none">Điện thoại di động</a>
          <span class="mx-2 text-muted">›</span>
          <span class="text-muted">{{ product?.name || "iPhone 17 Pro Max 256GB" }}</span>
        </nav>

        <div class="row gx-lg-5 align-items-start product-main-area position-relative">
          
          <div class="col-lg-7 mb-4 mb-lg-0 sticky-wrapper">
            <div class="gallery-inner sticky-element">
              <div class="main-img-box bg-light-gray rounded-4 mb-3 d-flex align-items-center justify-content-center position-relative" style="aspect-ratio: 1/1;">
                <button class="peel-arrow-btn left shadow-sm"><i class="bi bi-chevron-left"></i></button>
                <img :src="product?.image || 'https://placehold.co/600x600/f4f4f4/49435b?text=Main+Image'" class="img-fluid mix-blend main-display-img w-75 h-75 object-fit-contain" alt="Product" />
                <button class="peel-arrow-btn right shadow-sm"><i class="bi bi-chevron-right"></i></button>
              </div>
              
              <div class="row g-2">
                <div class="col" v-for="i in 5" :key="i">
                  <div class="thumb-box bg-light-gray rounded-3 overflow-hidden cursor-pointer" :class="{ 'active-thumb': i === 1 }">
                    <img :src="product?.image || 'https://placehold.co/120x150/f4f4f4/49435b?text=' + i" class="img-fluid mix-blend w-100 h-100 object-fit-contain" style="padding: 10px;" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="col-lg-5">
            <div class="product-info-form ms-lg-2 pe-lg-3 pt-lg-2">
              
              <div class="mb-3 d-flex align-items-center gap-1" style="font-size: 11px">
                <div class="text-dark d-flex gap-1">
                  <i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i>
                </div>
                <span class="text-dark fw-medium ms-1">1,248 đánh giá</span>
              </div>
              
              <h1 class="fw-bold mb-3 product-title-lg">{{ product?.name || 'iPhone 17 Pro Max 256GB' }}</h1>
              
              <div class="d-flex align-items-baseline mb-2">
                <span class="fw-bold fs-4 me-2 text-peel-red">${{ product?.price?.toFixed(2) || '1199.00' }}</span>
                <span class="text-muted text-decoration-line-through fw-medium" style="font-size: 14px;">${{ product?.oldPrice?.toFixed(2) || '1299.00' }}</span>
              </div>
              
              <div class="shipping-info mb-4 text-dark" style="font-size: 13.5px;">
                <p class="mb-1"><a href="#" class="text-dark text-decoration-underline">Miễn phí vận chuyển</a> toàn quốc cho đơn hàng từ $500.</p>
                <p class="mb-0">Trả góp 0% lãi suất, chỉ từ <strong>$99.00/tháng</strong> với <span class="shop-pay-logo">shopPay</span> <a href="#" class="text-dark text-decoration-underline ms-1">Tìm hiểu thêm</a></p>
              </div>

              <p class="product-desc-text mb-4 text-dark lh-base" style="font-size: 14px;">
                Siêu phẩm công nghệ mới nhất với chip A18 Pro đột phá, hệ thống camera 48MP nâng cấp toàn diện và thời lượng pin bền bỉ nhất từ trước đến nay. Khung viền Titanium chuẩn hàng không vũ trụ mang lại sự kết hợp hoàn hảo giữa độ bền và trọng lượng siêu nhẹ.
              </p>

              <div class="mb-4">
                <p class="fw-bold small mb-2">Màu sắc: <span class="fw-normal text-muted">Titan Đen</span></p>
                <div class="d-flex flex-wrap gap-2 mb-2">
                  <div v-for="(colorHex, index) in fallbackColors" :key="index"
                       class="color-dot" 
                       :class="{ active: selectedColor === colorHex }"
                       :style="{ background: colorHex }"
                       @click="selectedColor = colorHex">
                  </div>
                </div>
                <a href="#" class="text-dark text-decoration-underline fw-bold" style="font-size: 12px;">Xem ảnh thực tế màu sắc</a>
              </div>

              <div class="d-flex gap-2 mb-3 mt-4" ref="mainAddToCartBtn">
                <div class="qty-selector-box d-flex align-items-center justify-content-between rounded-1 bg-light-gray" style="width: 120px;">
                  <button class="px-2 border-0 bg-transparent text-dark fs-5 fw-medium" @click="qty > 1 ? qty-- : null">−</button>
                  <input type="text" :value="qty" readonly class="text-center bg-transparent border-0 fw-bold" style="width: 40px; outline:none; font-size: 15px;" />
                  <button class="px-2 border-0 bg-transparent text-dark fs-5 fw-medium" @click="qty++">+</button>
                </div>
                <button class="btn btn-peel-gray flex-grow-1 fw-bold rounded-1">Thêm Vào Giỏ Hàng</button>
              </div>
              
              <button class="btn btn-shop-pay-purple w-100 fw-bold text-white mb-2 d-flex justify-content-center align-items-center gap-1 rounded-1">
                Mua ngay qua <span class="fs-5" style="font-family: serif; font-weight: 900">shop</span>
              </button>
              
              <div class="text-center mb-5 pb-2">
                <a href="#" class="text-dark text-decoration-underline fw-medium" style="font-size: 11px">Xem thêm các hình thức thanh toán</a>
              </div>

              <div class="pairs-well-with-section mb-4">
                <h6 class="fw-bold mb-3 fs-6">Phụ kiện mua kèm giảm giá</h6>
                
                <div class="accessory-card p-3 mb-3 d-flex align-items-center cursor-pointer rounded-3">
                  <div class="accessory-img bg-white rounded-2 me-3 d-flex align-items-center justify-content-center p-2">
                    <img src="https://placehold.co/80x80/fff/333?text=AirPods" class="img-fluid mix-blend object-fit-contain" />
                  </div>
                  <div class="flex-grow-1">
                    <p class="text-muted mb-0" style="font-size: 11px;">Tai nghe không dây</p>
                    <p class="fw-bold mb-1" style="font-size: 13px;">Apple AirPods Pro (Thế hệ 2) Type-C</p>
                    <p class="mb-0 fw-bold text-peel-red" style="font-size: 13px;">$199.00 <span class="text-muted text-decoration-line-through small fw-normal ms-1">$249.00</span></p>
                  </div>
                </div>

                <div class="accessory-card p-3 mb-4 d-flex align-items-center cursor-pointer rounded-3">
                  <div class="accessory-img bg-white rounded-2 me-3 d-flex align-items-center justify-content-center p-2">
                    <img src="https://placehold.co/80x80/fff/333?text=Charger" class="img-fluid mix-blend object-fit-contain" />
                  </div>
                  <div class="flex-grow-1">
                    <p class="text-muted mb-0" style="font-size: 11px;">Củ sạc nhanh</p>
                    <p class="fw-bold mb-1" style="font-size: 13px;">Củ Sạc Nhanh Apple 20W USB-C Chính Hãng</p>
                    <p class="mb-0 fw-bold text-peel-red" style="font-size: 13px;">$19.00 <span class="text-muted text-decoration-line-through small fw-normal ms-1">$25.00</span></p>
                  </div>
                </div>
              </div>

              <div class="d-flex gap-4 pt-3 mb-5">
                <a href="#" class="text-dark text-decoration-none small fw-bold"><i class="bi bi-share me-2"></i> Chia sẻ</a>
                <a href="#" class="text-dark text-decoration-none small fw-bold"><i class="bi bi-question-circle me-2"></i> Gửi câu hỏi</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section class="why-choose-bg py-5 my-5 border-top">
        <div class="container py-5 text-center">
          <h2 class="fw-bold mb-5 pb-4 display-6">Tại Sao Chọn LATRA</h2>
          <div class="row align-items-center px-lg-5">
            <div class="col-md-4 text-md-center">
              <div class="mb-5 feature-item">
                <div class="icon-circle mb-3 mx-auto"><i class="bi bi-shield-check"></i></div>
                <h6 class="fw-bold small letter-spacing-1">BẢO HÀNH 12 THÁNG</h6>
                <p class="small text-muted px-md-4">Cam kết 100% hàng chính hãng, bảo hành toàn quốc tại các trung tâm ủy quyền.</p>
              </div>
              <div class="mb-5 feature-item">
                <div class="icon-circle mb-3 mx-auto"><i class="bi bi-credit-card"></i></div>
                <h6 class="fw-bold small letter-spacing-1">TRẢ GÓP 0% LÃI SUẤT</h6>
                <p class="small text-muted px-md-4">Hỗ trợ trả góp linh hoạt qua thẻ tín dụng hoặc các công ty tài chính với thủ tục nhanh gọn.</p>
              </div>
              <div class="feature-item">
                <div class="icon-circle mb-3 mx-auto"><i class="bi bi-arrow-repeat"></i></div>
                <h6 class="fw-bold small letter-spacing-1">THU CŨ ĐỔI MỚI</h6>
                <p class="small text-muted px-md-4">Trợ giá thu cũ đổi mới cực tốt, giúp bạn lên đời thiết bị với chi phí tiết kiệm nhất.</p>
              </div>
            </div>
            <div class="col-md-4 my-5 my-md-0">
              <img src="https://placehold.co/300x550/e8f4f3/49435b?text=Premium+Services" class="img-fluid mix-blend main-feature-img" />
            </div>
            <div class="col-md-4 text-md-center">
              <div class="mb-5 feature-item">
                <div class="icon-circle mb-3 mx-auto"><i class="bi bi-truck"></i></div>
                <h6 class="fw-bold small letter-spacing-1">GIAO HÀNG SIÊU TỐC</h6>
                <p class="small text-muted px-md-4">Giao hàng tận nơi miễn phí, nhận máy ngay trong vòng 2 giờ đối với khu vực nội thành.</p>
              </div>
              <div class="feature-item">
                <div class="icon-circle mb-3 mx-auto"><i class="bi bi-headset"></i></div>
                <h6 class="fw-bold small letter-spacing-1">HỖ TRỢ KỸ THUẬT 24/7</h6>
                <p class="small text-muted px-md-4">Đội ngũ chuyên viên luôn sẵn sàng giải đáp mọi thắc mắc và hỗ trợ cài đặt phần mềm.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="container-fluid px-lg-4 py-5 overflow-hidden">
        <div class="video-carousel-wrapper position-relative">
          <button class="video-nav-btn left shadow" @click="scrollVideos('left')">
            <i class="bi bi-chevron-left"></i>
          </button>

          <div class="video-scroll-track d-flex gap-3 py-3 px-2 no-scrollbar" ref="videoTrack">
            <div class="video-card flex-shrink-0" v-for="i in 8" :key="i">
              <div class="video-placeholder rounded-4 position-relative overflow-hidden bg-dark cursor-pointer">
                <div class="w-100 h-100 bg-secondary opacity-50"></div>
                <div class="sound-icons position-absolute top-0 end-0 m-3 d-flex gap-2">
                  <div class="icon-circle-small bg-white bg-opacity-25 text-white d-flex align-items-center justify-content-center rounded-circle"><i class="bi bi-volume-mute-fill"></i></div>
                  <div class="icon-circle-small bg-white bg-opacity-25 text-white d-flex align-items-center justify-content-center rounded-circle"><i class="bi bi-play-fill"></i></div>
                </div>
                <div class="video-handle position-absolute bottom-0 start-0 m-3 text-white fw-bold small">
                  @review_congnghe_{{ i }}
                </div>
              </div>
            </div>
          </div>

          <button class="video-nav-btn right shadow" @click="scrollVideos('right')">
            <i class="bi bi-chevron-right"></i>
          </button>
        </div>
      </section>

      <section class="container custom-container py-5 mt-3">
        <div class="row align-items-center g-5 mb-5 pb-5">
          <div class="col-lg-5 pe-lg-5">
            <h2 class="fw-bold mb-4 display-6" style="letter-spacing: -0.03em">Thiết Kế Đỉnh Cao Mới</h2>
            <p class="text-muted lh-lg" style="font-size: 15px">
              Thừa hưởng những đường nét tinh tế nhất, thế hệ điện thoại mới mang đến viền màn hình mỏng bậc nhất thế giới, kết hợp cùng mặt kính Ceramic Shield thế hệ mới chống trầy xước vượt trội, cho độ bền bỉ đáng kinh ngạc.
            </p>
          </div>
          <div class="col-lg-7">
            <div class="bg-light-gray rounded-4 overflow-hidden d-flex align-items-center justify-content-center p-4">
              <img src="https://placehold.co/800x500/f4f4f4/49435b?text=Design+Highlight" class="img-fluid mix-blend rounded-3" />
            </div>
          </div>
        </div>

        <div class="row align-items-center g-5 mb-5 pb-5 flex-row-reverse">
          <div class="col-lg-5 ps-lg-5">
            <h2 class="fw-bold mb-4 display-6" style="letter-spacing: -0.03em">Sức Mạnh Xử Lý Vượt Giới Hạn</h2>
            <p class="text-muted lh-lg" style="font-size: 15px">
              Trang bị con chip xử lý được sản xuất trên tiến trình 3nm thế hệ thứ hai, mang lại hiệu năng CPU và GPU nhanh hơn đến 20%, hỗ trợ tối đa các tác vụ AI thông minh và khả năng chơi game đồ họa nặng không giật lag.
            </p>
          </div>
          <div class="col-lg-7">
            <div class="bg-light-gray rounded-4 overflow-hidden d-flex align-items-center justify-content-center p-4">
              <img src="https://placehold.co/800x500/f4f4f4/49435b?text=Performance+Chipset" class="img-fluid mix-blend rounded-3" />
            </div>
          </div>
        </div>
        
        <div class="row align-items-center g-5 pt-3">
          <div class="col-lg-5 pe-lg-5">
            <h2 class="fw-bold mb-4 display-6" style="letter-spacing: -0.03em">Camera Chuyên Nghiệp Trong Tầm Tay</h2>
            <p class="text-muted lh-lg" style="font-size: 15px">
              Hệ thống camera tiên tiến nhất với cảm biến chính 48MP và khả năng thu phóng quang học 5x sắc nét. Tính năng chụp đêm được cải thiện đột phá, giúp bạn bắt trọn mọi khoảnh khắc rực rỡ dù trong điều kiện thiếu sáng.
            </p>
          </div>
          <div class="col-lg-7">
            <div class="bg-light-gray rounded-4 overflow-hidden d-flex align-items-center justify-content-center p-4">
              <img src="https://placehold.co/800x500/f4f4f4/49435b?text=Camera+Features" class="img-fluid mix-blend rounded-3" />
            </div>
          </div>
        </div>
      </section>

      <section class="container custom-container py-5 mb-4 mt-5">
         <div class="row justify-content-center">
           <div class="col-lg-8">
              <h2 class="text-center fw-bold mb-5">Các Câu Hỏi Thường Gặp</h2>

              <div class="peel-custom-faq mb-5 pb-5 border-bottom">
                <div v-for="(item, index) in faqList" :key="index" class="faq-card border rounded-3 mb-3" :class="{ 'bg-light-blue': openFaqIndex === index }">
                  <button @click="toggleFaq(index)" class="w-100 d-flex justify-content-between align-items-center p-4 bg-transparent border-0 text-start">
                    <span class="fw-bold fs-6" :class="{ 'text-dark': openFaqIndex === index, 'text-muted': openFaqIndex !== index }">
                      {{ item.question }}
                    </span>
                    <span class="faq-icon fs-4 fw-light lh-1 text-muted" :class="{ 'icon-rotate text-dark': openFaqIndex === index }">
                      {{ openFaqIndex === index ? "−" : "+" }}
                    </span>
                  </button>
                  <div class="faq-answer-wrapper" :class="{ 'is-open': openFaqIndex === index }">
                    <div class="faq-answer-inner">
                      <div class="px-4 pb-4 pt-1 text-dark" style="font-size: 14.5px; line-height: 1.6">
                        {{ item.answer }}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <h2 class="text-center fw-bold mb-5 mt-5">Đánh Giá Từ Khách Hàng</h2>
              <div class="d-flex align-items-center justify-content-center gap-5 mb-5">
                <div class="text-center">
                  <div class="text-dark fs-5">
                    <i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i>
                  </div>
                  <p class="fw-bold mb-0 mt-2">4.99 trên 5 sao</p>
                  <p class="small text-muted mb-0">Dựa trên 1,248 lượt đánh giá</p>
                </div>
                <button class="btn btn-dark px-4 py-3 fw-bold rounded-1">Viết đánh giá</button>
              </div>
              
              <div class="review-item border-top py-4">
                <p class="small text-muted mb-1">Sản phẩm: <a href="#" class="text-dark text-decoration-underline">iPhone 17 Pro Max 256GB</a></p>
                <div class="d-flex justify-content-between align-items-center mb-2">
                  <div class="text-dark small"><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i></div>
                  <span class="small text-muted">20/02/2026</span>
                </div>
                <p class="fw-bold mb-1">Hoàng Tuấn <span class="badge bg-dark text-white rounded-1 ms-1" style="font-size: 10px">Đã mua hàng</span></p>
                <p class="fw-bold mb-2">Trải nghiệm tuyệt vời, giao hàng siêu nhanh!</p>
                <p class="text-muted small lh-lg">Vừa đặt hàng buổi sáng thì đầu giờ chiều shop đã giao tới tận nơi. Máy fullbox nguyên seal, active đủ bảo hành. Cầm bản Titan cực kỳ nhẹ và sang. Rất hài lòng với dịch vụ chăm sóc khách hàng của LATRA.</p>
              </div>

              <div class="review-item border-top py-4">
                <p class="small text-muted mb-1">Sản phẩm: <a href="#" class="text-dark text-decoration-underline">iPhone 17 Pro 128GB</a></p>
                <div class="d-flex justify-content-between align-items-center mb-2">
                  <div class="text-dark small"><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i></div>
                  <span class="small text-muted">15/02/2026</span>
                </div>
                <p class="fw-bold mb-1">Mai Phương <span class="badge bg-dark text-white rounded-1 ms-1" style="font-size: 10px">Đã mua hàng</span></p>
                <p class="fw-bold mb-2">Camera quay phim xuất sắc</p>
                <p class="text-muted small lh-lg">Mình mua máy để làm vlog và thực sự bất ngờ với chất lượng chống rung của máy. Máy không bị nóng lên quá nhiều khi quay 4K. Thủ tục làm trả góp 0% tại shop cũng rất nhanh, chưa tới 15 phút là xong.</p>
              </div>
           </div>
         </div>
      </section>

      <div class="sticky-cart-bar bg-white border-top shadow-lg py-3" :class="{ 'is-active': isStickyBarVisible }">
        <div class="container custom-container h-100">
          <div class="row h-100 align-items-center justify-content-between">
            <div class="col-auto d-flex align-items-center gap-3">
              <div class="bg-light-gray rounded p-1 border" style="width: 45px; height: 55px">
                <img :src="product?.image || 'https://placehold.co/40x50/f4f4f4/49435b?text=Phone'" class="img-fluid mix-blend h-100 w-100 object-fit-contain" />
              </div>
              <div class="d-none d-sm-block">
                <p class="mb-0 fw-bold small">{{ product?.name || "iPhone 17 Pro Max 256GB" }}</p>
                <p class="mb-0 small"><span class="text-peel-red fw-bold">${{ product?.price ? Number(product.price).toFixed(2) : '1199.00' }}</span> <span class="text-muted text-decoration-line-through ms-1" style="font-size: 11px">$1299.00</span></p>
              </div>
            </div>
            <div class="col d-flex justify-content-end align-items-center gap-3">
              <select class="form-select border-0 shadow-none fw-medium d-none d-sm-block bg-transparent" style="width: auto; cursor: pointer">
                <option>Titan Đen</option>
              </select>
              <div class="qty-selector-box border rounded-pill d-none d-md-flex bg-light-gray align-items-center justify-content-between" style="width: 110px; height: 48px;">
                <button @click="qty > 1 ? qty-- : null" class="border-0 bg-transparent text-dark fs-5 fw-medium px-2">−</button>
                <input type="text" :value="qty" readonly class="border-0 bg-transparent text-center fw-bold" style="width: 30px; outline:none;" />
                <button @click="qty++" class="border-0 bg-transparent text-dark fs-5 fw-medium px-2">+</button>
              </div>
              <button class="btn btn-dark fw-bold px-5 form-rounded" style="height: 48px">Thêm Vào Giỏ</button>
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted } from "vue";

const props = withDefaults(defineProps<{ product?: any }>(), {
  product: () => ({
    name: "iPhone 17 Pro Max 256GB",
    price: 1199.00,
    oldPrice: 1299.00,
    image: "https://placehold.co/600x600/f4f4f4/49435b?text=iPhone+17+Pro+Max",
    colors: ["#333333", "#ffffff", "#BDB7AB", "#1A436E"]
  })
});
const qty = ref(1);

const isStickyBarVisible = ref(false);
const mainAddToCartBtn = ref<HTMLElement | null>(null);
let observer: IntersectionObserver | null = null;

const fallbackColors = ["#333333", "#ffffff", "#BDB7AB", "#1A436E"];
const selectedColor = ref(props.product?.colors?.[0] || fallbackColors[0]);

watch(() => props.product, (newP) => {
  qty.value = 1;
  selectedColor.value = newP?.colors?.[0] || fallbackColors[0];
});

const videoTrack = ref<HTMLElement | null>(null);

const scrollVideos = (direction: 'left' | 'right') => {
  if (!videoTrack.value) return;
  const scrollAmount = 280; 
  videoTrack.value.scrollBy({
    left: direction === 'left' ? -scrollAmount : scrollAmount,
    behavior: 'smooth'
  });
};

const faqList = ref([
  { question: "Sản phẩm có hỗ trợ 2 SIM không?", answer: "Có, toàn bộ dòng iPhone 17 bán ra tại LATRA đều hỗ trợ 2 SIM (bao gồm 1 nano SIM và 1 eSIM), giúp bạn dễ dàng quản lý công việc và cuộc sống." },
  { question: "Thời lượng pin thực tế của dòng Pro Max là bao lâu?", answer: "Theo bài test tiêu chuẩn, iPhone 17 Pro Max có thể phát video liên tục lên đến 29 giờ, đáp ứng thoải mái nhu cầu sử dụng cường độ cao cả ngày dài mà không cần sạc lại." },
  { question: "Máy có đi kèm củ sạc không?", answer: "Theo quy định bảo vệ môi trường từ nhà sản xuất, trong hộp sản phẩm chỉ bao gồm máy và cáp sạc USB-C. Khách hàng có thể mua thêm củ sạc chính hãng tại shop với giá ưu đãi." },
  { question: "Chính sách bảo hành tại LATRA như thế nào?", answer: "Sản phẩm được bảo hành chính hãng 1 đổi 1 trong vòng 30 ngày đầu nếu có lỗi từ nhà sản xuất. Sau đó, máy sẽ được bảo hành sửa chữa miễn phí 12 tháng tại các trung tâm bảo hành ủy quyền trên toàn quốc." },
]);
const openFaqIndex = ref<number | null>(1);

const toggleFaq = (index: number) => {
  openFaqIndex.value = openFaqIndex.value === index ? null : index;
};

onMounted(() => {
  if (typeof window !== 'undefined' && 'IntersectionObserver' in window) {
    observer = new IntersectionObserver(
      (entries: IntersectionObserverEntry[]) => {
        const entry = entries[0];
        if (entry) {
          isStickyBarVisible.value = !entry.isIntersecting;
        }
      },
      { threshold: 0 }
    );

    if (mainAddToCartBtn.value) {
      observer.observe(mainAddToCartBtn.value);
    }
  }
});

onUnmounted(() => {
  if (observer && mainAddToCartBtn.value) {
    observer.unobserve(mainAddToCartBtn.value);
  }
  if (observer) {
    observer.disconnect();
  }
});
</script>

<style scoped>
.page-wrapper { width: 100%; }

.product-detail-page { font-family: "Inter", sans-serif; color: #111; }
.custom-container { max-width: 1240px; }
.mix-blend { mix-blend-mode: multiply; }
.bg-light-gray { background-color: #f4f4f4; }
.text-peel-red { color: #d32f2f !important; }
.cursor-pointer { cursor: pointer; }

.product-main-area {
  position: relative;
}
@media (min-width: 992px) {
  .sticky-element { 
    position: -webkit-sticky !important; 
    position: sticky !important; 
    top: 110px !important; 
    height: max-content; 
    z-index: 10; 
    padding-bottom: 2rem; 
  }
}

.product-title-lg { font-size: 30px; letter-spacing: -0.03em; font-weight: 700; }
.shop-pay-logo { color: #5a31f4; font-weight: 800; }
.form-rounded { border-radius: 6px !important; }
.color-dot { width: 32px; height: 32px; border-radius: 50%; border: 1px solid #dcdcdc; padding: 3px; background-clip: content-box !important; cursor: pointer; transition: transform 0.2s ease;}
.color-dot.active { border-color: #000; transform: scale(1.1); }

.peel-arrow-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: #fff;
  border: 1px solid #eaeaea;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  color: #333;
  z-index: 5;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 2px 5px rgba(0,0,0,0.05);
}
.peel-arrow-btn:hover { background-color: #f8f8f8; color: #000; box-shadow: 0 4px 10px rgba(0,0,0,0.1); }
.peel-arrow-btn.left { left: 15px; }
.peel-arrow-btn.right { right: 15px; }

.main-img-box { border-radius: 16px !important; }
.thumb-box { border-radius: 12px !important; transition: border-color 0.2s ease; border: 1px solid transparent; }
.active-thumb { border-color: #000 !important; }

.btn-peel-gray { background-color: #E8E8E8; color: #000; height: 48px; transition: 0.2s; }
.btn-peel-gray:hover { background-color: #dcdcdc; }
.btn-shop-pay-purple { background-color: #5a31f4; height: 48px; transition: background-color 0.2s; }
.btn-shop-pay-purple:hover { background-color: #4b26d3; }

.accessory-card { background-color: #f8f8f8; transition: border-color 0.3s ease, background-color 0.3s ease; border: 1px solid transparent; }
.accessory-card:hover { border-color: #dcdcdc; background-color: #f0f0f0;}
.accessory-img { width: 70px; height: 70px; flex-shrink: 0; overflow: hidden; }

.faq-card { border-color: #eaeaea !important; transition: background-color 0.4s ease; }
.faq-card button:focus { outline: none; }
.faq-icon { font-family: monospace; display: inline-block; width: 20px; text-align: center; transition: transform 0.3s ease; }
.icon-rotate { transform: rotate(180deg); }
.bg-light-blue { background-color: #f9fcff; border-color: #e0ecf8 !important; }
.faq-answer-wrapper { display: grid; grid-template-rows: 0fr; opacity: 0; transition: grid-template-rows 0.4s cubic-bezier(0.25, 0.8, 0.25, 1), opacity 0.4s ease; }
.faq-answer-wrapper.is-open { grid-template-rows: 1fr; opacity: 1; }
.faq-answer-inner { overflow: hidden; }

.video-carousel-wrapper { position: relative; }
.video-scroll-track { 
  overflow-x: auto; 
  scroll-snap-type: x mandatory; 
  scroll-behavior: smooth;
  scrollbar-width: none; 
  -ms-overflow-style: none;  
}
.video-scroll-track::-webkit-scrollbar { display: none; width: 0; height: 0; }
.video-card { scroll-snap-align: start; }
.video-placeholder { width: 260px; height: 450px; }
.icon-circle-small { width: 30px; height: 30px; font-size: 14px; backdrop-filter: blur(5px); }

.video-nav-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 45px;
  height: 45px;
  border-radius: 50%;
  background-color: rgba(60, 60, 60, 0.9);
  color: white;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  z-index: 10;
  cursor: pointer;
  transition: background-color 0.2s;
}
.video-nav-btn:hover { background-color: rgba(30, 30, 30, 1); }
.video-nav-btn.left { left: 10px; }
.video-nav-btn.right { right: 10px; }

.why-choose-bg { background-color: #f2fafa; }
.icon-circle { width: 44px; height: 44px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: #5dbbaf; font-size: 22px; }
.letter-spacing-1 { letter-spacing: 1px; }

.sticky-cart-bar { position: fixed; bottom: 0; left: 0; width: 100%; z-index: 1040; transform: translateY(100%); visibility: hidden; transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
.sticky-cart-bar.is-active { transform: translateY(0); visibility: visible; }
</style>