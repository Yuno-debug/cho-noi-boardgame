/* ==========================================================================
   CHỢ NỔI — Interactive Website Controller
   ========================================================================== */

(() => {
  'use strict';

  // --- 1. Sticky Header, Mobile Menu & Scroll Spy ---
  const header = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  const navLinks = Array.from(document.querySelectorAll('.nav-link[data-section]'));
  const sections = navLinks
    .map((link) => document.getElementById(link.dataset.section))
    .filter(Boolean);

  const onScroll = () => {
    if (window.scrollY > 30) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    const scrollPos = window.scrollY + 140;
    let currentId = sections[0]?.id || 'home';
    for (const sec of sections) {
      if (sec.offsetTop <= scrollPos) {
        currentId = sec.id;
      }
    }
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.dataset.section === currentId);
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mainNav.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        mainNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // --- 2. Subtle 3D Tilt on Hero Box ---
  const heroBox = document.getElementById('heroBoxTilt');
  if (heroBox && window.matchMedia('(pointer: fine)').matches) {
    heroBox.addEventListener('mousemove', (e) => {
      const rect = heroBox.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      heroBox.style.transform = `perspective(1000px) rotateY(${x * 16 - 4}deg) rotateX(${-y * 14 + 2}deg) scale(1.02)`;
    });
    heroBox.addEventListener('mouseleave', () => {
      heroBox.style.transform = 'perspective(1000px) rotateY(-8deg) rotateX(4deg)';
    });
  }

  // --- 3. Interactive Board Explorer ---
  const boardZones = {
    start: {
      title: '1. Ô Xuất Phát',
      desc: 'Điểm khởi hành của mọi thương lái. Tất cả người chơi bắt đầu từ đây với 1.500 đồng và 1 thuyền di chuyển. Mỗi lần đi qua hoặc dừng tại ô Xuất Phát, bạn nhận ngay 500 đồng từ Ngân Hàng.',
      tip: '💡 Mẹo chiến thuật: Sau khi nâng cấp gian hàng lên Cấp 2 (2 thuyền nhỏ), bạn cần quay vòng qua Xuất Phát để mở khóa quyền nâng lên Cấp 3 (ghe bầu lớn)!'
    },
    goods: {
      title: '2. 24 Ô Hàng Hóa Đặc Sản',
      desc: 'Trải dài 4 cạnh bàn cờ gồm 4 nhóm màu tương ứng với Thẻ Nhiệm Vụ: Rau củ (Rau cải, Dưa leo, Súp lơ, Cà rốt, Hành tây, Khoai lang), Trái cây (Chôm chôm, Xoài, Cam, Chuối, Dừa, Dưa hấu), Nông sản – Thịt cá (Đậu phộng, Gạo, Cà phê, Gà, Heo, Thịt bò, Cá, Ốc, Tôm) và Đồ ăn sáng trên sông (Bánh mì, Bánh canh, Phở).',
      tip: '💡 Mẹo chiến thuật: Quan sát đối thủ hay ghé mua nhóm hàng nào để đoán Thẻ Nhiệm Vụ Bí Mật của họ và nâng cấp ô đó sớm!'
    },
    tax: {
      title: '3. Ô Bến Bãi (Ô Thuế)',
      desc: 'Bốn ô Bến Bãi nằm rải rác trên bàn cờ là ô Thuế công cộng — không thể mua hay sở hữu. Khi dừng tại đây, bạn nộp thuế cho Ngân Hàng dựa trên số lượng thuyền nâng cấp đang có: Ghe nhỏ 50 đồng/ghe, Ghe lớn 100 đồng/ghe.',
      tip: '💡 Lưu ý: Càng nâng cấp nhiều ghe thì doanh thu càng lớn nhưng thuế Bến Bãi cũng tăng — hãy luôn giữ dòng tiền dự phòng!'
    },
    disaster: {
      title: '4. Ô Thiên Tai',
      desc: 'Người chơi chỉ bị giữ chân tại đây khi rút phải Thẻ Cơ Hội yêu cầu hoặc gieo đôi 3 lần liên tiếp (đi ngang qua bình thường chỉ là ghé thăm). Trong khi ở ô Thiên Tai, bạn vẫn được thu phí và giao dịch từ tài sản của mình.',
      tip: '💡 Cách thoát: Trả phí giải cứu 200 đồng, hoặc gieo đôi trong tối đa 2 lượt thử (lần thứ 3 không ra đôi thì trả 200đ và di chuyển).'
    },
    chance: {
      title: '5. Ô Cơ Hội (?)',
      desc: 'Mỗi khi dừng tại ô Cơ Hội, bạn rút lá trên cùng của bộ 40 Thẻ Cơ Hội và thực hiện ngay tình huống sông nước: nhận tiền thưởng, hoán đổi vị trí thuyền, tung xúc xắc chẵn lùi lẻ tiến, hay xử lý hàng bị ướt do mưa gió.',
      tip: '💡 Điểm nhấn: Bạn có thể kéo xuống phần Hướng dẫn chơi để rút thử ngay 1 trong 20 mẫu Thẻ Cơ Hội thật!'
    },
    festival: {
      title: '6. Ô Lễ Hội',
      desc: 'Không gian lễ hội sông nước an toàn, không phát sinh giao dịch bắt buộc. Đặc biệt, người chơi dừng ở đây được chọn chỉ định 1 ô hàng hóa mình đang sở hữu để thu x2 trong vòng đi trước khi quay lại ô Xuất Phát.',
      tip: '💡 Mẹo chiến thuật: Hãy chọn ô ở Cấp 2–3 nằm ngay trước vị trí đối thủ sắp đi qua để nhân đôi lợi nhuận!'
    },
    trade: {
      title: '7. Ô Thương Lái Trao Đổi',
      desc: 'Nơi gặp gỡ giữa các thương hồ: bạn có quyền thương lượng trao đổi trực tiếp hàng hóa (Đồng Xu Hàng Hóa), tài sản hoặc tiền với bất kỳ người chơi nào khác trên bàn cờ để đôi bên cùng tiến gần đến Nhiệm Vụ Bí Mật.',
      tip: '💡 Mẹo chiến thuật: Khéo léo trao đổi phần hàng dư thừa lấy đúng nhóm hàng bạn đang thiếu mà không làm lộ toàn bộ mục tiêu!'
    }
  };

  const zoneDetailBox = document.getElementById('zoneDetailBox');
  const zoneBtns = document.querySelectorAll('.zone-btn');
  const hotspots = document.querySelectorAll('.board-hotspot');

  const selectZone = (zoneKey) => {
    const data = boardZones[zoneKey];
    if (!data || !zoneDetailBox) return;

    zoneDetailBox.innerHTML = `
      <h4>${data.title}</h4>
      <p>${data.desc}</p>
      <p class="zone-tip">${data.tip}</p>
    `;

    zoneBtns.forEach((btn) => btn.classList.toggle('active', btn.dataset.zone === zoneKey));
    hotspots.forEach((hs) => hs.classList.toggle('active', hs.dataset.zone === zoneKey));
  };

  zoneBtns.forEach((btn) => btn.addEventListener('click', () => selectZone(btn.dataset.zone)));
  hotspots.forEach((hs) => hs.addEventListener('click', () => selectZone(hs.dataset.zone)));
  selectZone('start');

  // --- 4. How-to-Play Tabs ---
  const ruleTabs = document.querySelectorAll('.rule-tab');
  const rulePanels = document.querySelectorAll('.rule-panel');

  ruleTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      ruleTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      rulePanels.forEach((p) => {
        p.classList.toggle('active', p.id === `tab-${target}`);
      });
    });
  });

  // --- 5. Interactive Chance Card Flipper (Real 20 Cards) ---
  const drawChanceBtn = document.getElementById('drawChanceBtn');
  const chanceFlipCard = document.getElementById('chanceFlipCard');
  const chanceFrontImg = document.getElementById('chanceFrontImg');
  const chanceCounter = document.getElementById('chanceCounter');

  let lastCardNum = 0;
  let isFlipped = false;

  const drawRandomChance = () => {
    if (!chanceFlipCard || !chanceFrontImg) return;

    let nextNum;
    do {
      nextNum = Math.floor(Math.random() * 20) + 1;
    } while (nextNum === lastCardNum);
    lastCardNum = nextNum;

    const padded = String(nextNum).padStart(2, '0');
    const cardPath = `Thẻ Cơ Hội/Thẻ Cơ Hội-${padded}.png`;

    if (isFlipped) {
      // Flip back briefly, swap artwork, flip forward
      chanceFlipCard.classList.remove('flipped');
      setTimeout(() => {
        chanceFrontImg.src = cardPath;
        chanceFrontImg.alt = `Thẻ Cơ Hội số ${padded}`;
        chanceFlipCard.classList.add('flipped');
        if (chanceCounter) chanceCounter.textContent = `Lá bài vừa rút: Thẻ Cơ Hội #${padded} / 20`;
      }, 310);
    } else {
      chanceFrontImg.src = cardPath;
      chanceFrontImg.alt = `Thẻ Cơ Hội số ${padded}`;
      chanceFlipCard.classList.add('flipped');
      isFlipped = true;
      if (chanceCounter) chanceCounter.textContent = `Lá bài vừa rút: Thẻ Cơ Hội #${padded} / 20`;
    }
  };

  if (drawChanceBtn) drawChanceBtn.addEventListener('click', drawRandomChance);
  if (chanceFlipCard) {
    chanceFlipCard.addEventListener('click', drawRandomChance);
    chanceFlipCard.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        drawRandomChance();
      }
    });
  }

  // --- 6. Product Gallery ---
  const galleryMainImg = document.getElementById('galleryMainImg');
  const galleryCaption = document.getElementById('galleryCaption');
  const galleryThumbs = document.querySelectorAll('.g-thumb');

  galleryThumbs.forEach((thumb) => {
    thumb.addEventListener('click', () => {
      const src = thumb.dataset.src;
      const cap = thumb.dataset.caption || '';
      if (galleryMainImg) {
        galleryMainImg.src = src;
        galleryMainImg.dataset.caption = cap;
      }
      if (galleryCaption) galleryCaption.textContent = cap;
      galleryThumbs.forEach((t) => t.classList.toggle('active', t === thumb));
    });
  });

  // --- 7. Lightbox Modal ---
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  const openLightbox = (src, caption) => {
    if (!lightboxModal || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = caption || 'Hình ảnh phóng to Chợ Nổi';
    if (lightboxCaption) lightboxCaption.textContent = caption || '';
    lightboxModal.hidden = false;
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    if (!lightboxModal) return;
    lightboxModal.hidden = true;
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.zoomable').forEach((img) => {
    img.addEventListener('click', () => openLightbox(img.src, img.dataset.caption || img.alt));
  });

  document.querySelectorAll('[data-open-lightbox]').forEach((btn) => {
    btn.addEventListener('click', () => openLightbox(btn.dataset.openLightbox, btn.dataset.caption));
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) closeLightbox();
    });
  }

  // --- 8. Order Form, Edition Sync & Confirmation Receipt ---
  const orderEdition = document.getElementById('orderEdition');
  const orderQty = document.getElementById('orderQty');
  const qtyMinus = document.getElementById('qtyMinus');
  const qtyPlus = document.getElementById('qtyPlus');
  const orderTotal = document.getElementById('orderTotal');
  const summaryDetail = document.getElementById('summaryDetail');
  const quickBuyBtn = document.getElementById('quickBuyBtn');
  const orderForm = document.getElementById('orderForm');
  const formError = document.getElementById('formError');

  const orderModal = document.getElementById('orderModal');
  const orderModalClose = document.getElementById('orderModalClose');
  const receiptDetails = document.getElementById('receiptDetails');
  const sendOrderZalo = document.getElementById('sendOrderZalo');
  const sendOrderWa = document.getElementById('sendOrderWa');
  const sendOrderMail = document.getElementById('sendOrderMail');
  const copyOrderBtn = document.getElementById('copyOrderBtn');

  const formatVND = (num) => `${Number(num).toLocaleString('vi-VN')}₫`;

  const updateOrderTotal = () => {
    if (!orderEdition || !orderQty) return;
    const selectedOpt = orderEdition.options[orderEdition.selectedIndex];
    const unitPrice = Number(selectedOpt.dataset.price || 490000);
    const qty = Math.max(1, Math.min(50, parseInt(orderQty.value, 10) || 1));
    orderQty.value = qty;

    const total = unitPrice * qty;
    if (orderTotal) orderTotal.textContent = formatVND(total);
    if (summaryDetail) {
      const label = selectedOpt.value === 'combo' ? 'Combo 2 Hộp Quà Tặng' : 'Hộp Tiêu Chuẩn';
      summaryDetail.textContent = `${qty} × ${label}`;
    }
  };

  if (orderEdition) orderEdition.addEventListener('change', updateOrderTotal);
  if (orderQty) orderQty.addEventListener('input', updateOrderTotal);
  if (qtyMinus) {
    qtyMinus.addEventListener('click', () => {
      orderQty.value = Math.max(1, (parseInt(orderQty.value, 10) || 1) - 1);
      updateOrderTotal();
    });
  }
  if (qtyPlus) {
    qtyPlus.addEventListener('click', () => {
      orderQty.value = Math.min(50, (parseInt(orderQty.value, 10) || 1) + 1);
      updateOrderTotal();
    });
  }

  if (quickBuyBtn) {
    quickBuyBtn.addEventListener('click', () => {
      const checked = document.querySelector('input[name="quickEdition"]:checked');
      if (checked && orderEdition) {
        orderEdition.value = checked.value;
        updateOrderTotal();
      }
      document.getElementById('order-form')?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => document.getElementById('customerName')?.focus(), 550);
    });
  }

  updateOrderTotal();

  let latestOrderText = '';

  if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (formError) {
        formError.hidden = true;
        formError.textContent = '';
      }

      const name = document.getElementById('customerName').value.trim();
      const phone = document.getElementById('customerPhone').value.trim();
      const email = document.getElementById('customerEmail').value.trim();
      const address = document.getElementById('customerAddress').value.trim();
      const payment = document.getElementById('paymentMethod').value;
      const note = document.getElementById('customerNote').value.trim();

      if (!name || !phone || !address) {
        if (formError) {
          formError.textContent = 'Vui lòng điền đầy đủ Họ tên, Số điện thoại / Zalo và Địa chỉ giao hàng.';
          formError.hidden = false;
        }
        return;
      }

      const selectedOpt = orderEdition.options[orderEdition.selectedIndex];
      const editionName = selectedOpt.textContent;
      const qty = parseInt(orderQty.value, 10) || 1;
      const totalStr = orderTotal.textContent;
      const orderCode = 'CN-' + Math.floor(100000 + Math.random() * 900000);

      latestOrderText = [
        `ĐƠN ĐẶT HÀNG BOARD GAME CHỢ NỔI`,
        `Mã đơn: ${orderCode}`,
        `Sản phẩm: ${editionName}`,
        `Số lượng: ${qty}`,
        `Tổng tiền dự kiến: ${totalStr}`,
        `Khách hàng: ${name}`,
        `SĐT / Zalo: ${phone}`,
        email ? `Email: ${email}` : null,
        `Địa chỉ: ${address}`,
        `Thanh toán: ${payment}`,
        note ? `Ghi chú: ${note}` : null
      ]
        .filter(Boolean)
        .join('\n');

      if (receiptDetails) receiptDetails.textContent = latestOrderText;

      const encoded = encodeURIComponent(latestOrderText);
      if (sendOrderZalo) sendOrderZalo.href = 'https://zalo.me/0931613788';
      if (sendOrderWa) sendOrderWa.href = `https://wa.me/84931613788?text=${encoded}`;
      if (sendOrderMail) {
        sendOrderMail.href = `mailto:nguyenhainam17052004@gmail.com?subject=${encodeURIComponent(
          `[${orderCode}] Đặt mua Board Game Chợ Nổi`
        )}&body=${encoded}`;
      }

      if (orderModal) {
        orderModal.hidden = false;
        document.body.style.overflow = 'hidden';
      }
    });
  }

  const closeOrderModal = () => {
    if (!orderModal) return;
    orderModal.hidden = true;
    document.body.style.overflow = '';
  };

  if (orderModalClose) orderModalClose.addEventListener('click', closeOrderModal);
  if (orderModal) {
    orderModal.addEventListener('click', (e) => {
      if (e.target === orderModal) closeOrderModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      closeOrderModal();
    }
  });

  // --- 9. Toast & Copy Utilities ---
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
  };

  const copyText = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`✓ Đã sao chép ${label}`);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast(`✓ Đã sao chép ${label}`);
    }
  };

  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', () => copyText(btn.dataset.copy, btn.dataset.copy));
  });

  if (copyOrderBtn) {
    copyOrderBtn.addEventListener('click', () => {
      if (latestOrderText) copyText(latestOrderText, 'nội dung đơn hàng');
    });
  }

  if (sendOrderZalo) {
    sendOrderZalo.addEventListener('click', () => {
      if (latestOrderText) copyText(latestOrderText, 'đơn hàng (dán vào Zalo)');
    });
  }

  // --- 10. Scroll Reveal Observer (Progressive Enhancement) ---
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('js-animate');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
    );
    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add('visible');
      } else {
        io.observe(el);
      }
    });
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }
})();
