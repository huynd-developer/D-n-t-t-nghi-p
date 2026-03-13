<template>
  <header class="navbar navbar-expand-lg border-bottom py-3 custom-navbar sticky-top">
    <div class="container-fluid px-lg-5">
      
      <a class="navbar-brand logo-link order-1 me-0" href="#" @click.prevent="goHome">
        <h2 class="fw-bold mb-0 tracking-wide" style="letter-spacing: 0.2em;">LATRA</h2>
      </a>

      <div class="collapse navbar-collapse justify-content-center order-3" id="navbarNav">
        <ul class="navbar-nav gap-lg-4">
          
          <li class="nav-item mega-menu-wrapper" @click.stop="toggleMenu">
            <a class="nav-link custom-link" href="#" @click.prevent>
              Sản phẩm 
              <i class="bi bi-chevron-down ms-1 arrow-icon" :class="{ 'rotate-180': isMenuOpen }"></i>
            </a>

            <div class="mega-menu shadow-sm" :class="{ 'show-mega': isMenuOpen }" @click.stop>
              <div class="container py-5">
                <div class="row justify-content-center">
                  
                  <div class="col-lg-6 pe-lg-5">
                    <div class="row">
                      <div class="col-4">
                        <h6 class="menu-heading">Apple iPhone</h6>
                        <ul class="menu-list mb-5">
                          <li v-for="phone in applePhones" :key="phone">
                            <a href="#" @click.prevent="selectPhone(phone)">{{ phone }}</a>
                          </li>
                          <li class="mt-3"><a href="#" class="shop-all-link">Shop All &rarr;</a></li>
                        </ul>

                        <h6 class="menu-heading">Apple iPad</h6>
                        <ul class="menu-list">
                          <li><a href="#" class="shop-all-link">Shop All &rarr;</a></li>
                        </ul>
                      </div>

                      <div class="col-4">
                        <h6 class="menu-heading">Samsung Galaxy</h6>
                        <ul class="menu-list">
                          <li v-for="phone in samsungPhones" :key="phone.name">
                            <a href="#" @click.prevent="selectPhone(phone.name)" :class="{'text-primary': phone.isNew}">
                              {{ phone.name }}
                              <span v-if="phone.isNew" class="badge bg-primary rounded-pill new-badge ms-1">NEW</span>
                            </a>
                          </li>
                          <li class="mt-3"><a href="#" class="shop-all-link">Shop All &rarr;</a></li>
                        </ul>
                      </div>

                      <div class="col-4">
                        <h6 class="menu-heading">Google Pixel</h6>
                        <ul class="menu-list">
                          <li v-for="phone in googlePhones" :key="phone">
                            <a href="#" @click.prevent="selectPhone(phone)">{{ phone }}</a>
                          </li>
                          <li class="mt-3"><a href="#" class="shop-all-link">Shop All &rarr;</a></li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  
                  <div class="col-lg-6 ps-lg-5 border-start">
                    <div class="mega-product-grid">
                      <div class="mega-card" v-for="item in megaProducts" :key="item.name" @click="selectPhone(item.name)">
                        <div class="mega-card-img">
                          <img :src="item.img" :alt="item.name">
                        </div>
                        
                        <div class="mega-card-body">
                          <div class="mega-card-info">
                            <h6 class="mega-card-title" v-html="item.formattedName"></h6>
                            <p class="mega-card-desc">{{ item.desc }}</p>
                          </div>
                          <div class="mega-arrow-btn">
                            <i class="bi bi-arrow-up-right"></i>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </li>

          <li v-for="item in normalMenuItems" :key="item" class="nav-item">
            <a class="nav-link custom-link" href="#">{{ item }}</a>
          </li>
        </ul>
      </div>

      <div class="d-flex align-items-center gap-4 header-icons order-4">
        <a href="#" class="text-dark fs-5"><i class="bi bi-search"></i></a>
        <a href="#" class="text-dark fs-5"><i class="bi bi-person"></i></a>
        <a href="#" class="text-dark fs-5"><i class="bi bi-cart3"></i></a>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';

const emit = defineEmits(['change-page']);
const isMenuOpen = ref(false);

const normalMenuItems = ['Screen Protection', 'Charging', 'Accessories', 'About'];

const applePhones = [
  'iPhone 17 Pro Max', 'iPhone 17 Pro', 'iPhone 17', 'iPhone 17 Air',
  'iPhone 16 Pro Max', 'iPhone 16 Pro', 'iPhone 16 Plus', 'iPhone 16e', 'iPhone 16',
  'iPhone 15 Pro Max', 'iPhone 15 Pro', 'iPhone 15 Plus', 'iPhone 15',
  'iPhone 14 Pro Max', 'iPhone 14 Pro', 'iPhone 14 Plus', 'iPhone 14'
];

const samsungPhones = [
  { name: 'Galaxy S26 Ultra', isNew: true }, { name: 'Galaxy S26 Plus', isNew: true }, { name: 'Galaxy S26', isNew: true },
  { name: 'Galaxy S25 Ultra' }, { name: 'Galaxy S25+' }, { name: 'Galaxy S25' },
  { name: 'Galaxy S24 Ultra' }, { name: 'Galaxy S24+' }, { name: 'Galaxy S24' },
  { name: 'Galaxy S23 Ultra' }, { name: 'Galaxy S23+' }, { name: 'Galaxy S23' }
];

const googlePhones = [
  'Pixel 10 Pro XL', 'Pixel 10 Pro', 'Pixel 10', 
  'Pixel 9 Pro XL', 'Pixel 9 Pro', 'Pixel 9', 
  'Pixel 8 Pro', 'Pixel 8', 
  'Pixel 7 Pro', 'Pixel 7', 'Pixel 7a', 
  'Pixel 6 Pro', 'Pixel 6'
];

const megaProducts = [
  { name: 'Super Thin Case', formattedName: 'Super<br>Thin Case', desc: '0.02in Thin', img: 'https://placehold.co/300x300/a8b9d3/ffffff?text=Super+Thin' },
  { name: 'Magnetic Case', formattedName: 'Magnetic<br>Case', desc: 'Embedded Magnets', img: 'https://placehold.co/300x300/4c6b8c/ffffff?text=Magnetic' },
  { name: 'Active Case', formattedName: 'Active<br>Case', desc: '10ft Drop-Tested', img: 'https://placehold.co/300x300/e6e6e6/333333?text=Active' },
  { name: 'Flex Case', formattedName: 'Flex<br>Case', desc: 'Added Grip', img: 'https://placehold.co/300x300/98c5d1/333333?text=Flex' },
  { name: 'RePeel Case', formattedName: 'RePeel<br>Case', desc: 'Recycled Material', img: 'https://placehold.co/300x300/d9d9d9/333333?text=RePeel' }
];

const toggleMenu = () => { isMenuOpen.value = !isMenuOpen.value; };
const closeMenu = () => { isMenuOpen.value = false; };
const selectPhone = (name: string) => {
  isMenuOpen.value = false; 
  emit('change-page', { page: 'category', phone: name });
};
const goHome = () => {
  isMenuOpen.value = false;
  emit('change-page', { page: 'home' });
};

onMounted(() => { window.addEventListener('click', closeMenu); });
onUnmounted(() => { window.removeEventListener('click', closeMenu); });
</script>

<style scoped>
/* ĐÃ CẬP NHẬT CSS: Thêm sticky, top: 0, và z-index 1020 */
.custom-navbar { 
  background: #fff; 
  z-index: 1020; 
  position: sticky; 
  top: 0; 
  transition: all 0.3s ease; 
}
.custom-link { color: #000 !important; font-weight: 500; font-size: 15px; padding: 10px 15px; }

/* MEGA MENU */
.mega-menu {
  position: absolute; top: 100%; left: 0; width: 100vw; background: white;
  border-top: 1px solid #f0f0f0; z-index: 999;
  visibility: hidden; opacity: 0; pointer-events: none;
  transform: translateY(10px);
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  max-height: 85vh; overflow-y: auto;
}
.show-mega { visibility: visible; opacity: 1; pointer-events: auto; transform: translateY(0); }
.arrow-icon { display: inline-block; transition: transform 0.3s ease; font-size: 12px; }
.rotate-180 { transform: rotate(180deg); }

/* BÊN TRÁI */
.menu-heading { font-weight: 700; margin-bottom: 1.2rem; color: #000; font-size: 14px; }
.menu-list { list-style: none; padding: 0; }
.menu-list li { margin-bottom: 12px; }
.menu-list a { text-decoration: none; color: #444; font-size: 13.5px; transition: color 0.2s; }
.menu-list a:hover { color: #000; text-decoration: underline; }
.shop-all-link { color: #000 !important; font-weight: 500; }
.new-badge { font-size: 9px; padding: 3px 6px; letter-spacing: 0.5px; background-color: #2b6cb0 !important; vertical-align: middle;}

/* BÊN PHẢI: LƯỚI CARD */
.mega-product-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  max-width: 520px; /* Giữ kích thước thẻ vừa vặn */
  padding-bottom: 20px;
}

.mega-card {
  background: #fff;
  border: 1px solid #f0f0f0;
  border-radius: 16px;
  overflow: hidden; 
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
}

.mega-card:hover {
  border-color: #dcdcdc;
  box-shadow: 0 10px 25px rgba(0,0,0,0.05);
}

.mega-card-img {
  width: 100%;
  aspect-ratio: 1;
  background-color: #f8f8f8;
  display: flex;
  align-items: center;
  justify-content: center;
}

.mega-card-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.mega-card:hover .mega-card-img img { transform: scale(1.04); }

.mega-card-body {
  padding: 12px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-grow: 1;
}

.mega-card-info { padding-right: 6px; }

.mega-card-title {
  font-size: 13.5px;
  font-weight: 600;
  line-height: 1.25;
  margin-bottom: 4px;
  color: #000;
}

.mega-card-desc { font-size: 11px; color: #888; margin: 0; }

.mega-arrow-btn {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: #F1F1F1;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #000;
  font-size: 13px;
  flex-shrink: 0;
  transition: all 0.2s;
}

.mega-card:hover .mega-arrow-btn { background-color: #e4e4e4; }
</style>