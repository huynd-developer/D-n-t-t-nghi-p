<template>
  <div class="product-card" @click="$emit('go-detail')">
    <div class="image-wrapper">
      <img :src="image" :alt="name" class="product-img">
      
      <div class="hover-actions">
        <button class="search-btn shadow-sm" @click.stop="$emit('open-quickview')">
          <i class="bi bi-search"></i>
        </button>
        <button class="choose-btn shadow-sm" @click.stop="$emit('open-quickview')">
          Choose Options
        </button>
      </div>
    </div>

    <div class="info-wrapper text-start">
      <div class="category-text">{{ category }}</div>
      <h2 class="product-title">{{ name }}</h2>
      
      <div class="price-wrap">
        <span class="current-price">${{ price.toFixed(2) }}</span>
        <span class="old-price">${{ oldPrice.toFixed(2) }}</span>
      </div>

      <div v-if="colors && colors.length" class="color-wrap">
        <div v-for="(color, idx) in colors.slice(0, 6)" :key="idx" 
             class="color-dot" :style="{ backgroundColor: color }">
        </div>
        <span v-if="colors.length > 6" class="more-colors">+{{ colors.length - 6 }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineEmits(['go-detail', 'open-quickview']);
defineProps<{
  image: string,
  category: string,
  name: string,
  price: number,
  oldPrice: number,
  colors?: string[]
}>();
</script>

<style scoped>
.product-card { 
  cursor: pointer; 
  display: flex;
  flex-direction: column;
}

/* 1. KHUNG ẢNH: Chuẩn màu và tràn viền */
.image-wrapper { 
  background-color: #F4F4F4; /* Màu nền xám nhạt tiêu chuẩn */
  border-radius: 16px; /* Bo góc cực mượt */
  aspect-ratio: 1; /* Khung luôn luôn vuông 1:1 */
  position: relative;
  overflow: hidden; 
  margin-bottom: 14px; 
}

.product-img { 
  position: absolute;
  top: 0; 
  left: 0;
  width: 100%; 
  height: 100%; 
  object-fit: cover; /* Ép ảnh giãn ra lấp đầy toàn bộ khung, xóa bỏ lỗi viền lồng nhau */
  transition: transform 0.4s ease; 
}

.product-card:hover .product-img { 
  transform: scale(1.04); /* Phóng to nhẹ khi hover */
}

/* 2. HIỆU ỨNG HOVER */
.hover-actions { 
  position: absolute; inset: 0; 
  background: rgba(0,0,0,0.02); 
  opacity: 0; transition: opacity 0.3s ease; 
  pointer-events: none; 
}
.product-card:hover .hover-actions { 
  opacity: 1; 
  pointer-events: auto;
}

.search-btn { 
  position: absolute; top: 12px; right: 12px; 
  width: 42px; height: 42px; 
  border-radius: 50%; background: #fff; border: none; 
  display: flex; align-items: center; justify-content: center; 
  transform: translateY(-8px); transition: all 0.3s ease; 
  color: #000; font-size: 16px;
}
.product-card:hover .search-btn { transform: translateY(0); }
.search-btn:hover { background: #f8f9fa; }

.choose-btn { 
  position: absolute; bottom: 12px; left: 50%; transform: translate(-50%, 8px); 
  width: calc(100% - 24px); 
  background: rgba(255, 255, 255, 0.95);
  border: none; border-radius: 10px; /* Bo góc nút Options */
  padding: 12px 0; font-size: 14px; font-weight: 600;
  transition: all 0.3s ease; color: #000; 
}
.product-card:hover .choose-btn { transform: translate(-50%, 0); }
.choose-btn:hover { background: #000; color: #fff; }

/* 3. TYPOGRAPHY (Căn chỉnh pixel-perfect giống ảnh PEEL) */
.info-wrapper {
  padding: 0;
}

.category-text { 
  font-size: 12px; 
  color: #888; 
  margin-bottom: 4px;
}

.product-title { 
  font-size: 15px; 
  color: #000; 
  font-weight: 400; 
  line-height: 1.3; 
  margin-bottom: 6px;
}

.price-wrap {
  margin-bottom: 10px;
  display: flex;
  align-items: baseline; 
  gap: 6px;
}

.current-price { 
  color: #c43030; /* Đỏ đô chuẩn PEEL */
  font-weight: 600; 
  font-size: 14.5px; 
}

.old-price { 
  color: #999; 
  text-decoration: line-through; 
  font-size: 13px; 
}

/* 4. MÀU SẮC (Chấm màu nhỏ gọn, sát nhau) */
.color-wrap {
  display: flex;
  align-items: center;
  flex-wrap: wrap; 
  gap: 6px; 
}

.color-dot { 
  width: 18px; 
  height: 18px; 
  border-radius: 50%; 
  border: 1px solid #d0d0d0; /* Viền bao quanh chấm màu */
}

.more-colors { 
  font-size: 12.5px; 
  color: #000; 
  font-weight: 400; 
  margin-left: 2px; 
}
</style>