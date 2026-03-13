<template>
  <div class="category-page">
    <section class="hero-section py-5 mb-5" style="background-color: #faf8f5">
      <div class="container-fluid px-lg-5 text-center text-lg-start">
        <div class="row align-items-center">
          <div class="col-lg-6 pe-lg-5">
            <h1 class="fw-bold display-5">{{ phoneName || "iPhone 17 Series" }}</h1>
            <p class="text-muted">Khám phá thế hệ smartphone đột phá nhất với sức mạnh không tưởng.</p>
          </div>
          <div class="col-lg-6 text-center">
            <img src="https://placehold.co/500x300/transparent/333?text=Smartphone+Collection" class="img-fluid hero-img" />
          </div>
        </div>
      </div>
    </section>

    <div class="container-fluid px-lg-5 pb-5">
      <div class="row">
        <aside class="col-lg-3 pe-lg-5 sidebar-filters">
          <div v-for="(group, gIndex) in filterGroups" :key="gIndex" class="filter-group mb-4">
            <div class="d-flex justify-content-between align-items-center mb-3 cursor-pointer select-none" @click="group.isOpen = !group.isOpen">
              <h6 class="filter-title fw-bold mb-0 text-uppercase">{{ group.title }}</h6>
              <div class="custom-icon" :class="{ 'is-open': group.isOpen }">
                <span class="line-h"></span>
                <span class="line-v"></span>
              </div>
            </div>

            <div class="roll-container" :class="{ 'is-open': group.isOpen }">
              <div class="roll-content-wrapper">
                <div class="roll-content pb-2">
                  <div v-if="group.type === 'checkbox'">
                    <div v-for="item in group.items" :key="item" class="form-check custom-checkbox mb-2">
                      <input class="form-check-input shadow-none" type="checkbox" :id="item" />
                      <label class="form-check-label text-dark ms-2" :for="item">{{ item }}</label>
                    </div>
                  </div>

                  <div v-if="group.type === 'color'">
                    <div class="d-flex flex-wrap gap-2 pt-1">
                      <div v-for="(color, cIndex) in filterColors" :key="cIndex" class="color-circle" :style="{ background: color }"></div>
                    </div>
                    <a href="#" class="text-dark small d-block mt-3 text-decoration-underline">+ Xem thêm</a>
                  </div>
                </div>
              </div>
            </div>
            <hr class="my-4 separator" />
          </div>
        </aside>

        <main class="col-lg-9">
          <div class="d-flex justify-content-between align-items-center mb-4 border-bottom pb-3">
            <span class="text-dark small fw-bold">{{ products.length }} sản phẩm</span>
            <div class="d-flex align-items-center gap-2">
              <span class="text-muted small">Sắp xếp theo:</span>
              <select class="form-select border-0 shadow-none p-0 w-auto cursor-pointer custom-select">
                <option>Nổi bật</option>
                <option>Bán chạy nhất</option>
                <option>Giá: Thấp đến Cao</option>
                <option>Giá: Cao xuống Thấp</option>
              </select>
            </div>
          </div>

          <div class="row row-cols-2 row-cols-md-3 row-cols-lg-4 g-4 pb-5">
            <div class="col" v-for="p in products" :key="p.id">
              <ProductCard 
                v-bind="p" 
                @go-detail="$emit('go-detail', p)" 
                @open-quickview="handleQuickView(p)"
              />
            </div>
          </div>
        </main>
      </div>
    </div>

    <section class="comparison-section py-5 border-top">
      <div class="container-fluid px-lg-5 py-4">
        <h2 class="text-center fw-bold mb-5 pb-3">Tìm Chiếc Điện Thoại Dành Riêng Cho Bạn</h2>
        
        <div class="row g-0 justify-content-center">
          <div class="col-lg-3 col-6 comparison-col" v-for="(comp, index) in comparisons" :key="index">
            <div class="px-3 px-lg-4 text-center d-flex flex-column h-100">
              <div class="comp-img-wrapper mb-4">
                <img :src="comp.img" class="img-fluid" :alt="comp.name">
              </div>
              
              <h5 class="fw-bold mb-2">{{ comp.name }}</h5>
              <p class="small text-muted mb-1">{{ comp.desc1 }}</p>
              <p class="small text-muted mb-4">{{ comp.desc2 }}</p>
              
              <button class="btn btn-light rounded-pill w-100 mb-5 fw-bold text-success-custom">
                {{ comp.btnText }}
              </button>

              <div class="specs text-center mb-4">
                <div class="spec-item mb-4">
                  <span class="spec-label d-block fw-bold mb-2">HIỆU NĂNG</span>
                  <div class="spec-bar"><div class="spec-fill" :style="{ width: comp.performance + '%' }"></div></div>
                </div>
                <div class="spec-item mb-4">
                  <span class="spec-label d-block fw-bold mb-2">CAMERA</span>
                  <div class="spec-bar"><div class="spec-fill" :style="{ width: comp.camera + '%' }"></div></div>
                </div>
                <div class="spec-item mb-4">
                  <span class="spec-label d-block fw-bold mb-2">PIN & SẠC</span>
                  <div class="spec-bar"><div class="spec-fill" :style="{ width: comp.battery + '%' }"></div></div>
                </div>
              </div>

              <div class="perfect-for text-center mt-auto pb-4">
                <p class="fw-bold text-success-custom small mb-3 text-uppercase">Phù hợp nhất với:</p>
                <ul class="list-unstyled text-muted lh-lg mb-0" style="font-size: 13px;">
                  <li v-for="(reason, i) in comp.reasons" :key="i">{{ reason }}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <div class="scroll-top-btn" @click="scrollToTop">
      <i class="bi bi-arrow-up"></i>
    </div>

    <QuickViewDrawer 
      :isOpen="isQuickViewOpen" 
      :product="selectedProduct" 
      @close="isQuickViewOpen = false"
      @go-full-detail="handleGoFullDetail"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from "vue";
import ProductCard from "../product/ProductCard.vue";
import QuickViewDrawer from "../product/QuickViewDrawer.vue";

defineProps<{ phoneName: string }>();
const emit = defineEmits(["go-detail"]);

const isQuickViewOpen = ref(false);
const selectedProduct = ref<any>(null);

const handleQuickView = (product: any) => {
  selectedProduct.value = product;
  isQuickViewOpen.value = true;
};

// Hàm xử lý lột Proxy để chống crash lịch sử trình duyệt
const handleGoFullDetail = (productData: any) => {
  isQuickViewOpen.value = false;
  const pureObject = JSON.parse(JSON.stringify(productData));
  emit('go-detail', pureObject);
};

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

const filterColors = ["#414141", "#000000", "#E4DED1", "#FFFFFF", "#FF924E", "#4A5368", "#645D71", "#F3F3F3", "linear-gradient(180deg, #000 0%, #555 100%)", "#232323", "#1F473A"];
const filterGroups = reactive([
  { title: "Thương hiệu", type: "checkbox", isOpen: true, items: ["Apple (15)", "Samsung (12)", "Xiaomi (8)", "OPPO (5)", "Google (4)"] },
  { title: "Bộ nhớ trong", type: "checkbox", isOpen: true, items: ["128GB (10)", "256GB (18)", "512GB (12)", "1TB (4)"] },
  { title: "Màu sắc", type: "color", isOpen: true },
  { title: "Dung lượng RAM", type: "checkbox", isOpen: false, items: ["8GB (15)", "12GB (20)", "16GB (7)", "24GB (2)"] },
  { title: "Tính năng nổi bật", type: "checkbox", isOpen: false, items: ["Hỗ trợ 5G (40)", "Sạc siêu nhanh (35)", "Màn hình gập (4)", "Chống nước IP68 (25)", "Camera AI (20)", "Chơi game cấu hình cao (15)"] }
]);

const products = [
  { id: 1, category: "Apple", name: "iPhone 17 Pro Max 256GB", price: 1199.00, oldPrice: 1299.00, colors: ["#333", "#fff", "#BDB7AB", "#4A5368"], image: "https://placehold.co/400x400/F1F1F1/333?text=iPhone+17+Pro+Max" },
  { id: 2, category: "Samsung", name: "Samsung Galaxy S24 Ultra 512GB", price: 1299.00, oldPrice: 1399.00, colors: ["#333", "#000", "#E4DED1", "#fff", "#645D71"], image: "https://placehold.co/400x400/F1F1F1/333?text=Galaxy+S24+Ultra" },
  { id: 3, category: "Apple", name: "iPhone 17 Pro 128GB", price: 999.00, oldPrice: 1099.00, colors: ["#333", "#fff", "#BDB7AB"], image: "https://placehold.co/400x400/F1F1F1/333?text=iPhone+17+Pro" },
  { id: 4, category: "Xiaomi", name: "Xiaomi 14 Ultra 512GB", price: 899.00, oldPrice: 999.00, colors: ["#000", "#fff"], image: "https://placehold.co/400x400/F1F1F1/333?text=Xiaomi+14+Ultra" }
];

const comparisons = [
  { name: "iPhone 17 Pro Max", desc1: "Đỉnh Cao Công Nghệ", desc2: "Màn hình 6.9 inch", btnText: "Mua iPhone 17 Pro Max", performance: 95, camera: 95, battery: 90, reasons: ["Yêu thích hệ sinh thái Apple", "Cần camera quay video chuyên nghiệp", "Thích màn hình cực lớn", "Đòi hỏi hiệu năng mạnh mẽ nhất", "Quan tâm đến giá trị bán lại"], img: "https://placehold.co/200x400/transparent/333?text=17+Pro+Max" },
  { name: "Galaxy S24 Ultra", desc1: "Quyền Năng AI Đột Phá", desc2: "Tích hợp bút S-Pen", btnText: "Mua Galaxy S24 Ultra", performance: 90, camera: 98, battery: 85, reasons: ["Thích tính năng Galaxy AI thông minh", "Thường xuyên ghi chú bằng bút S-Pen", "Đam mê chụp ảnh zoom quang học 10x", "Cần một thiết bị làm việc đa nhiệm tốt", "Thích thiết kế vuông vức, nam tính"], img: "https://placehold.co/200x400/transparent/333?text=S24+Ultra" },
  { name: "iPhone 17 Pro", desc1: "Nhỏ Gọn & Mạnh Mẽ", desc2: "Màn hình 6.3 inch", btnText: "Mua iPhone 17 Pro", performance: 95, camera: 90, battery: 80, reasons: ["Thích điện thoại vừa tay, dễ bỏ túi", "Cần sức mạnh tương đương bản Max", "Không cần màn hình quá lớn", "Yêu thích sự gọn gàng và cao cấp"], img: "https://placehold.co/200x400/transparent/333?text=17+Pro" },
  { name: "Xiaomi 14 Ultra", desc1: "Nhiếp Ảnh Gia Bỏ Túi", desc2: "Ống kính Leica cao cấp", btnText: "Mua Xiaomi 14 Ultra", performance: 90, camera: 100, battery: 88, reasons: ["Đam mê nhiếp ảnh chuyên sâu", "Thích tông màu ảnh nghệ thuật Leica", "Cần sạc siêu nhanh 90W", "Ưu tiên thiết kế mặt lưng da độc đáo"], img: "https://placehold.co/200x400/transparent/333?text=Xiaomi+14" }
];
</script>

<style scoped>
.sidebar-filters { font-family: "Inter", sans-serif; }
.cursor-pointer { cursor: pointer; }
.select-none { user-select: none; }
.custom-icon { position: relative; width: 14px; height: 14px; transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1); }
.line-h, .line-v { position: absolute; background-color: #000; transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1); }
.line-h { width: 100%; height: 1.5px; top: 50%; left: 0; transform: translateY(-50%); }
.line-v { width: 1.5px; height: 100%; left: 50%; top: 0; transform: translateX(-50%); }
.custom-icon.is-open { transform: rotate(180deg); }
.custom-icon.is-open .line-v { opacity: 0; transform: translateX(-50%) rotate(90deg); }
.roll-container { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 0.6s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.4s ease-in-out; opacity: 0; overflow: hidden; }
.roll-container.is-open { grid-template-rows: 1fr; opacity: 1; }
.roll-content-wrapper { min-height: 0; }
.filter-title { font-size: 14px; color: #000; }
.custom-checkbox .form-check-input { width: 17px; height: 17px; border-radius: 0px; border: 1px solid #d0d0d0; cursor: pointer; }
.custom-checkbox .form-check-input:checked { background-color: #000; border-color: #000; }
.color-circle { width: 30px; height: 30px; border-radius: 50%; border: 1px solid #e0e0e0; cursor: pointer; transition: all 0.2s; }
.color-circle:hover { border-color: #000; }
.separator { opacity: 0.1; border-top: 1px solid #000; margin: 30px 0; }
.custom-select { font-size: 14px; color: #000; background-color: transparent; }
.hero-img { mix-blend-mode: multiply; }

.comparison-col { border-right: 1px solid #eaeaea; }
.comparison-col:last-child { border-right: none; }
.comp-img-wrapper { height: 180px; display: flex; align-items: center; justify-content: center; }
.comp-img-wrapper img { max-height: 100%; }
.text-success-custom { color: #3b877f; }
.btn-light { background-color: #f2f7f6; border: none; font-size: 12px; letter-spacing: 0.5px; }
.btn-light:hover { background-color: #e5f0ee; }
.spec-label { font-size: 11px; letter-spacing: 1px; }
.spec-bar { width: 65%; height: 5px; background-color: #e0e0e0; border-radius: 5px; margin: 0 auto; position: relative; overflow: hidden; }
.spec-fill { position: absolute; top: 0; left: 0; height: 100%; background-color: #000; border-radius: 5px; }

.scroll-top-btn {
  position: fixed; bottom: 25px; right: 25px; width: 45px; height: 45px; background: #000; color: #fff;
  border-radius: 50%; display: flex; align-items: center; justify-content: center; cursor: pointer;
  z-index: 100; font-size: 18px; box-shadow: 0 4px 10px rgba(0,0,0,0.2); transition: background 0.3s;
}
.scroll-top-btn:hover { background: #333; }
</style>