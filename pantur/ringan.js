// Keep essential demos independent of the animation bundle.
(() => {
  const root = document.documentElement;
  const observer = new MutationObserver(() => {
    if (root.classList.contains('diam')) {
      observer.disconnect();
      init();
    }
  });
  observer.observe(root, { attributes: true, attributeFilter: ['class'] });

  function init() {
    root.classList.remove('memuat','hidup');
    const find = selector => document.querySelector(selector);
    const show = (key, text) => find('[data-' + key + ']').textContent = text;
    const rp = value => 'Rp' + Math.round(value).toLocaleString('id-ID');
    const rounded = value => rp(Math.round(value / 1000) * 1000);
    function update() {
      const deposit = +find('#setor').value;
      show('setor', rp(deposit));
      show('jadi', rounded(deposit * (1.005 ** 120 - 1) / .005));

      const price = find('#harga').value * 1e6;
      const years = +find('#tenor').value;
      const loan = price * .8;
      const rate = .09 / 12;
      const payment = loan * rate / (1 - (1 + rate) ** (-12 * years));
      show('harga', rp(price));
      show('tenor', years + ' tahun');
      show('pokok', rp(loan));
      show('bunga', rounded(payment * years * 12 - loan));
      show('cicil', rp(Math.ceil(payment / 1000) * 1000));

      const km = +find('#km').value;
      show('km', km + ' km');
      show('bensin', rounded(km * 30 * 13000 / 12));
      show('listrik', rounded(km * 30 * .15 * 1700));
    }
    document.querySelectorAll('.setel input').forEach(input => input.oninput = update);
    update();

    const list = find('.struk ul');
    list.replaceChildren();
    show('tot',rp(0));
    show('untung',rp(0));
    let total = 0, profit = 0;
    document.querySelectorAll('.rak button').forEach(button => {
      button.onclick = () => {
        if (list.children.length >= 5) {
          list.replaceChildren();
          total = profit = 0;
        }
        const { h, u, n } = button.dataset;
        const row = document.createElement('li');
        const amount = document.createElement('b');
        amount.textContent = rp(+h);
        row.append(n, amount);
        list.append(row);
        show('tot', rp(total += +h));
        show('untung', rp(profit += +u));
      };
    });

    const bills = [...document.querySelectorAll('.stoples button')];
    const remaining = () => {
      const due = bills.reduce((sum,b) => sum+(b.classList.contains('lunas')?Number(b.dataset.n):0),0);
      show('aman',rp(4000000-due));
      show('aman-n',bills.every(b=>b.classList.contains('lunas'))?'aman dipakai':'sisa uangmu');
    };
    bills.forEach(button=>button.onclick=()=>{
      button.classList.add('lunas');
      button.querySelector('span').textContent='Lunas';
      remaining();
    });
    remaining();
    const names=['Sari','Budi','Ani','Joko','Rina','Dedi','Lina','Agus'];
    find('.baki button').onclick=()=>show('giliran','Bulan ini giliran '+names[Math.floor(Math.random()*names.length)]+'!');
    const cards = [...document.querySelectorAll('.und')];
    function renderCards(){
      cards.forEach((card,i)=>{card.dataset.p=i;card.setAttribute('aria-pressed',i===0)});
    }
    cards.forEach(card=>card.onclick=()=>{
      if(card===cards[0]) cards.push(cards.shift());
      else cards.unshift(...cards.splice(cards.indexOf(card),1));
      renderCards();
    });
    renderCards();
    for(const button of document.querySelectorAll('.pasak button')){
      const item=document.createElement('div');
      item.append(...button.childNodes);
      button.replaceWith(item);
    }
    const clothes=[...document.querySelectorAll('.baju button')];
    find('.badan').querySelectorAll('.pakai').forEach(el=>el.remove());
    clothes.forEach(button=>{
      button.setAttribute('aria-pressed','false');
      button.onclick=()=>{
        const slot=button.dataset.s;
        const already=button.getAttribute('aria-pressed')==='true';
        for(const other of clothes)if(other.dataset.s===slot)other.setAttribute('aria-pressed','false');
        find('.badan .'+slot)?.remove();
        if(already)return;
        const image=new Image();
        image.src='seni/b/'+button.dataset.b+'.webp';
        image.alt=button.getAttribute('aria-label');
        image.className='pakai '+slot;
        image.style.zIndex={badan:1,mata:2,kepala:3,tangan:4}[slot];
        find('.badan').append(image);
        button.setAttribute('aria-pressed','true');
      };
    });
    const video = find('#tonton video');
    video.onended=video.onpause=video.onplay=null;
    video.controls = true;
    const choices = document.querySelectorAll('.versi button');
    choices.forEach(button => {
      button.onclick = () => {
        choices.forEach(other => other.setAttribute('aria-pressed', other === button));
        if (video.getAttribute('src') !== button.dataset.v) video.src = button.dataset.v;
        video.play().catch(() => { video.controls = true; });
      };
    });
  }
})();
