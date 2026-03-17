<template>
  <div id="app" class="d-flex flex-column min-vh-100">
    <div class="black-screen-overlay" :class="{ 'fade-out': !isLoading }"></div>

    <Navbar @change-page="updatePage" />

    <main class="flex-grow-1">
      <div v-if="currentPage === 'home'" class="home-placeholder text-center py-5">
        <h2 class="mt-5 fw-light">LATRA</h2>
      </div>

      <CategoryView 
        v-else-if="currentPage === 'category'" 
        :phoneName="currentPhone" 
        @go-detail="goToDetail" 
      />

      <ProductDetailView 
        v-else-if="currentPage === 'detail'" 
        :product="currentProduct" 
      />
    </main>

    <Footer />

    <div 
      class="scroll-top-btn" 
      :class="{ 'is-visible': showScrollButton }" 
      @click="scrollToTop"
    >
      <i class="bi bi-arrow-up"></i>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick } from 'vue';

import Navbar from './components/layout/layout/Navbar.vue';
import Footer from './components/layout/layout/Footer.vue';
import CategoryView from './components/layout/view/CategoryView.vue';
import ProductDetailView from './components/layout/view/ProductDetailView.vue';

// Khởi tạo trạng thái đang load = true (vừa vào web là đen màn hình)
const isLoading = ref(true);

const getSafeProductData = () => {
  try {
    const stored = sessionStorage.getItem('currentProduct');
    if (stored && stored !== 'undefined') {
      const parsed = JSON.parse(stored);
      if (parsed && typeof parsed.price === 'number') return parsed;
    }
  } catch (error) {
    console.error("Lỗi đọc Session Storage:", error);
  }
  return {
    id: 1, category: "Magnetic Case", name: "Super Thin iPhone 17 Air Case",
    price: 35.00, oldPrice: 39.00, colors: ["#000000", "#ffffff", "#1c1c1c", "#1a436e", "#1f473a", "#e4ded1"],
    image: "https://placehold.co/400x400/F1F1F1/333?text=Super+Thin+Case"
  };
};

const currentPage = ref(sessionStorage.getItem('currentPage') || 'home');
const currentPhone = ref(sessionStorage.getItem('currentPhone') || '');
const currentProduct = ref(getSafeProductData());

// ==========================================
// HÀM CHUYỂN TRANG (ĐÃ CHỈNH CHẬM LẠI)
// ==========================================
const navigateWithEffect = (action: () => void) => {
  isLoading.value = true; // 1. Kéo màn đen xuống
  
  // Tăng thời gian chờ màn đen phủ kín từ 400ms lên 600ms
  setTimeout(() => {
    action(); // 2. Đổi giao diện ngầm bên dưới
    window.scrollTo(0, 0); 
    
    // 3. Đợi Vue render xong giao diện mới thì từ từ kéo màn đen lên
    nextTick(() => {
      setTimeout(() => {
        isLoading.value = false;
      }, 150); // Chờ 150ms cho DOM ổn định rồi mới sáng lên
    });
  }, 600); 
};
// ==========================================

const updatePage = (data: { page: string, phone?: string }) => {
  navigateWithEffect(() => {
    currentPage.value = data.page;
    currentPhone.value = data.phone || '';

    sessionStorage.setItem('currentPage', currentPage.value);
    sessionStorage.setItem('currentPhone', currentPhone.value);
    window.history.pushState({ page: currentPage.value, phone: currentPhone.value }, '', `#${currentPage.value}`);
  });
};

const goToDetail = (productData: any) => {
  navigateWithEffect(() => {
    const safeData = {
      ...productData,
      price: productData.price || 35.00,
      oldPrice: productData.oldPrice || 39.00
    };

    currentProduct.value = safeData; 
    currentPage.value = 'detail';       

    sessionStorage.setItem('currentPage', 'detail');
    sessionStorage.setItem('currentProduct', JSON.stringify(safeData));
    window.history.pushState({ page: 'detail', product: safeData }, '', '#detail');
  });
};

const showScrollButton = ref(false);
const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
const handleScroll = () => showScrollButton.value = window.scrollY > 300;

onMounted(() => { 
  // F5 LẦN ĐẦU: Giữ màn hình đen 0.6 giây (600ms) rồi mới từ từ sáng lên
  setTimeout(() => {
    isLoading.value = false;
  }, 600);

  window.addEventListener('scroll', handleScroll); 

  window.addEventListener('popstate', (event) => {
    navigateWithEffect(() => {
      if (event.state && event.state.page) {
        currentPage.value = event.state.page;
        if (event.state.page === 'category') {
          currentPhone.value = event.state.phone || '';
        } else if (event.state.page === 'detail') {
          currentProduct.value = event.state.product || getSafeProductData();
        }
      } else {
        currentPage.value = 'home';
      }
    });
  });

  if (!history.state) {
    window.history.replaceState({ page: currentPage.value }, '', `#${currentPage.value}`);
  }
});

onUnmounted(() => { 
  window.removeEventListener('scroll', handleScroll); 
});
</script>

<style>
#app {
  min-height: 100vh;
}

/* ======================================================= */
/* CSS BỨC MÀN ĐEN (TẠO CẢM GIÁC LOAD CHẬM RÃI, SANG TRỌNG)*/
/* ======================================================= */
.black-screen-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: #0b0b0b; /* Đen tuyền nhưng hơi dịu mắt */
  z-index: 999999; 
  opacity: 1;
  pointer-events: all; 
  /* TĂNG THỜI GIAN CHUYỂN ĐỔI: 1.2s thay vì 0.5s, dùng cubic-bezier để mượt hơn */
  transition: opacity 1.2s cubic-bezier(0.25, 0.8, 0.25, 1); 
}

.black-screen-overlay.fade-out {
  opacity: 0;
  pointer-events: none; 
}
/* ======================================================= */

.scroll-top-btn {
  position: fixed; bottom: 30px; right: 30px; width: 44px; height: 44px;
  background-color: #000; color: #fff; border-radius: 4px;
  display: flex; align-items: center; justify-content: center; cursor: pointer;
  z-index: 1050; font-size: 18px; box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  opacity: 0; visibility: hidden; transform: translateY(20px);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
.scroll-top-btn.is-visible {
  opacity: 1; visibility: visible; transform: translateY(0);
}
.scroll-top-btn:hover { background-color: #333; }
</style>