<template>
  <div class="quick-view-wrapper" :class="{ 'is-active': isOpen }">
    <div class="drawer-overlay" @click="$emit('close')"></div>
    
    <div class="drawer-content shadow-lg">
      <button class="close-btn shadow-sm" @click="$emit('close')"><i class="bi bi-x-lg"></i></button>

      <div class="drawer-body">
        <div class="product-hero-bg">
          <img :src="product?.image" class="img-fluid" alt="Product">
          <div class="image-counter"><i class="bi bi-chevron-left me-2"></i> 1/70 <i class="bi bi-chevron-right ms-2"></i></div>
        </div>

        <div class="product-details-content p-4">
          <h2 class="product-title fw-bold">{{ product?.name }}</h2>
          <div class="price-section my-3">
            <span class="current-price text-danger fw-bold fs-4">${{ product?.price.toFixed(2) }}</span>
            <span class="old-price text-muted text-decoration-line-through ms-2">${{ product?.oldPrice.toFixed(2) }}</span>
            <div class="shipping-note small mt-1"><span class="text-decoration-underline">Phí vận chuyển</span> được tính ở bước thanh toán.</div>
          </div>

          <div class="shop-pay-installment mb-4 p-2 border rounded">
            <p class="small mb-0">Trả góp 2 kỳ miễn lãi, mỗi kỳ <strong>17,50 $</strong> với <span class="fw-bold" style="color: #5a31f4">shopPay</span> <a href="#" class="ms-1 text-dark">Tìm hiểu thêm</a></p>
          </div>

          <p class="product-description mb-4">Siêu phẩm công nghệ mới nhất với hệ thống camera nâng cấp toàn diện, chip xử lý đột phá và thời lượng pin bền bỉ nhất từ trước đến nay.</p>

          <div class="color-selector-section mb-4">
            <p class="fw-bold small mb-3">Màu sắc: <span class="fw-normal">{{ selectedColorName }}</span></p>
            <div class="color-grid">
              <div v-for="c in productColors" :key="c.name" class="color-box-item" :class="{ active: selectedColorName === c.name }" :style="{ background: c.hex }" @click="selectedColorName = c.name"></div>
            </div>
          </div>

          <div class="purchase-group d-flex gap-2 mb-3">
            <div class="quantity-picker">
              <button @click="quantity > 1 ? quantity-- : null">−</button>
              <input type="number" v-model="quantity" readonly>
              <button @click="quantity++">+</button>
            </div>
            <button class="btn add-to-cart-btn flex-grow-1 fw-bold">Thêm Vào Giỏ</button>
          </div>

          <button class="btn w-100 buy-shop-pay-btn py-3 mb-4">Mua ngay qua <span style="font-family: serif; font-weight: 900;">shop</span></button>
          <div class="text-center"><a href="#" class="small text-muted text-decoration-underline">Các phương thức thanh toán khác</a></div>
        </div>
      </div>

      <div class="drawer-footer border-top px-4 py-3">
        <a href="#" class="d-flex justify-content-between align-items-center text-dark text-decoration-none fw-bold small" @click.prevent="$emit('go-full-detail', product)">
          Xem chi tiết sản phẩm <i class="bi bi-chevron-right"></i>
        </a>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
defineProps<{ isOpen: boolean, product: any }>();
defineEmits(['close', 'go-full-detail']);

const quantity = ref(1);
const selectedColorName = ref('Titan Đen');
const productColors = [
  { name: 'Titan Đen', hex: '#333' }, { name: 'Đen Thạch Anh', hex: '#000' }, { name: 'Titan Sa Mạc', hex: '#E4DED1' },
  { name: 'Titan Trắng', hex: '#FFFFFF' }, { name: 'Bạc', hex: '#F3F3F3' }, { name: 'Đen Bóng', hex: 'linear-gradient(135deg, #000, #444)' },
  { name: 'Trắng Sứ', hex: '#fff' }
];
</script>

<style scoped>
.quick-view-wrapper { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; z-index: 9999; visibility: hidden; }
.quick-view-wrapper.is-active { visibility: visible; }
.drawer-overlay { position: absolute; width: 100%; height: 100%; background: rgba(0,0,0,0.4); opacity: 0; transition: 0.4s; }
.is-active .drawer-overlay { opacity: 1; }
.drawer-content { position: absolute; top: 0; right: -550px; width: 100%; max-width: 500px; height: 100%; background: #fff; transition: right 0.5s cubic-bezier(0.16, 1, 0.3, 1); display: flex; flex-direction: column; }
.is-active .drawer-content { right: 0; }
.drawer-body { flex: 1; overflow-y: auto; overflow-x: hidden; }
.product-hero-bg { background: #F1F1F1; padding: 40px 20px; text-align: center; position: relative; }
.product-hero-bg img { mix-blend-mode: multiply; }
.image-counter { position: absolute; bottom: 15px; left: 50%; transform: translateX(-50%); font-size: 14px; font-weight: 500; }
.color-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 10px; }
.color-box-item { aspect-ratio: 1; border-radius: 8px; border: 1px solid #ddd; cursor: pointer; padding: 2px; background-clip: content-box; }
.color-box-item.active { border: 2px solid #000; padding: 3px; }
.quantity-picker { display: flex; border: 1px solid #ddd; border-radius: 50px; padding: 5px 15px; align-items: center; }
.quantity-picker button { border: none; background: none; font-size: 20px; padding: 0 10px; outline: none; }
.quantity-picker input { width: 40px; border: none; text-align: center; font-weight: bold; pointer-events: none; outline: none;}
.add-to-cart-btn { background: #E8E8E8; color: #000; border-radius: 10px; border: none; padding: 12px; transition: background 0.2s;}
.add-to-cart-btn:hover { background: #dcdcdc; }
.buy-shop-pay-btn { background: #5a31f4; color: #fff; border-radius: 10px; font-size: 18px; transition: background 0.2s;}
.buy-shop-pay-btn:hover { background: #4b26d3; }
.drawer-footer { background: #fff; position: sticky; bottom: 0; }
.close-btn { position: absolute; top: 15px; right: 15px; border: none; background: #fff; width: 45px; height: 45px; border-radius: 50%; z-index: 100; cursor: pointer; transition: background 0.2s;}
.close-btn:hover { background: #f0f0f0; }
</style>