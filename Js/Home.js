 const COLORS = ['#0A66C2','#E7A33E','#7FC15E','#c0392b','#9b59b6'];
    const EMOJIS = ['😊','🚀','💡','🔥','👏','🎯','💪','✅','🌟','📌','🎉','💼'];

    const PEOPLE = [
      {id:1, name:'سارة العمري',  sub:'مهندسة برمجيات · Google',   ini:'سع', mutual:'12 معارف مشتركون', state:'none'},
      {id:2, name:'أحمد الشريف', sub:'مصمم UI/UX · Freelancer',    ini:'أش', mutual:'7 معارف مشتركون',  state:'none'},
      {id:3, name:'منى الزهراني',sub:'مديرة منتج · Noon',           ini:'مز', mutual:'3 معارف مشتركون',  state:'none'},
      {id:4, name:'خالد الحربي', sub:'مطور Full Stack · Startup',   ini:'خح', mutual:'9 معارف مشتركون',  state:'none'},
      {id:5, name:'نورة السالم', sub:'محللة بيانات · STC',          ini:'نس', mutual:'5 معارف مشتركون',  state:'none'},
    ];

    const DEFAULT_POSTS = [
      {id:'sp1',mine:false,author:'سارة العمري', ini:'سع',hl:'مهندسة برمجيات · Google',time:'منذ ساعتين',color:'#E7A33E',tag:'وظيفة جديدة',
      text:'🚀 سعيدة جداً بالإعلان عن انضمامي لفريق Google هذا الأسبوع!\nرحلة طويلة من التعلم والمثابرة — استمر دائماً، الإصرار هو المفتاح 💪',
      likes:342,comments:47,reposts:18,liked:false},
      {id:'sp2',mine:false,author:'أحمد الشريف',ini:'أش',hl:'مصمم UI/UX · Freelancer',time:'منذ 5 ساعات',color:'#7FC15E',tag:'تصميم',
      text:'نصيحة لكل مصمم مبتدئ:\nالتصميم الجيد لا يعني جمال الشكل فقط، بل يعني حل المشكلة بأبسط طريقة ممكنة.\nتعلّم من المستخدم قبل أن تبدأ في التصميم.',
      likes:218,comments:33,reposts:55,liked:false},
      {id:'sp3',mine:false,author:'خالد الحربي',ini:'خح',hl:'مطور Full Stack · Startup',time:'أمس',color:'#9b59b6',tag:'برمجة',
      text:'انتهيت للتو من قراءة "Clean Code" للمرة الثانية 📖\nكل مرة أقرأها أجد درساً جديداً. الكود النظيف ليس رفاهية، بل مسؤولية نحو زملائنا في الفريق.',
      likes:156,comments:21,reposts:44,liked:false},
      {id:'sp4',mine:false,author:'منى الزهراني',ini:'مز',hl:'مديرة منتج · Noon',time:'منذ يومين',color:'#c0392b',tag:'إدارة المنتج',
      text:'من أهم دروس إدارة المنتج:\nاستمع لمستخدميك أكثر مما تتحدث إليهم.\nالبيانات مهمة، لكن القصص البشرية هي التي تبني المنتجات الحقيقية.',
      likes:289,comments:52,reposts:67,liked:false},
    ];

    let posts = [];
    let currentUser = null;

    document.addEventListener('DOMContentLoaded', () => {
      const raw = localStorage.getItem('linkedin_session') || sessionStorage.getItem('linkedin_session');
      if (!raw) {
        window.location.href = './Login.html';
        return;
      }

      currentUser = JSON.parse(raw);

      const name = currentUser.name || currentUser.email || 'مستخدم';
      const headline = currentUser.headline || 'مستخدم LinkedIn';
      const ini = name.split(' ').map(p => p[0]).join('').slice(0,2) || '?';

      ['navAvatar','profileAvatar','feedAvatar','modalAvatar'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = ini;
      });

      document.getElementById('profileName').textContent = name;
      document.getElementById('profileHl').textContent = headline;
      document.getElementById('modalName').textContent = name;

      const storedP = localStorage.getItem('li_feed_posts');
      posts = storedP ? JSON.parse(storedP) : [...DEFAULT_POSTS];

      const storedC = localStorage.getItem('li_connections');
      if (storedC) {
        const st = JSON.parse(storedC);
        PEOPLE.forEach(p => {
          if (st[p.id]) p.state = st[p.id];
        });
      }

      renderFeed();
      renderPeople();
      updateViews();
    });

    function fmtNum(n) {
      return n >= 1000 ? (n / 1000).toFixed(1) + 'K' : n;
    }

    function savePosts() {
      localStorage.setItem('li_feed_posts', JSON.stringify(posts));
    }

    function saveConnections() {
      const st = {};
      PEOPLE.forEach(p => {
        st[p.id] = p.state;
      });
      localStorage.setItem('li_connections', JSON.stringify(st));
    }

    function updateViews() {
      document.getElementById('postViews').textContent = posts.filter(p => p.mine).length * 47;
    }

    function setActive(btn) {
      document.querySelectorAll('.nav-link-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    }

    function renderFeed() {
      const feed = document.getElementById('feed');

      if (!posts.length) {
        feed.innerHTML = `<div class="card border-0 shadow-sm rounded-4 empty-feed">لا توجد منشورات — كن أول من ينشر!</div>`;
        return;
      }

      feed.innerHTML = posts.map(p => {
        const c = p.mine ? '#0A66C2' : p.color;

        return `
          <div class="card border-0 shadow-sm rounded-4 mb-3" id="post-${p.id}">
            <div class="card-body pb-2">
              <div class="d-flex align-items-start gap-2 mb-2">
                <div class="av-circle" style="width:44px;height:44px;font-size:15px;background:${c}1a;color:${c}">${p.ini}</div>

                <div class="flex-grow-1">
                  <p class="fw-bold mb-0" style="font-size:13px;">${p.author}</p>
                  <p class="text-muted mb-0" style="font-size:11px;">${p.hl}</p>
                  <p class="text-muted mb-0" style="font-size:11px;">${p.time}</p>
                </div>

                ${p.mine ? `<button class="btn btn-light btn-sm rounded-circle" onclick="deletePost('${p.id}')" title="حذف">✕</button>` : ''}
              </div>

              <div class="post-body">
                ${p.text}
                ${p.tag ? `<div><span class="post-tag">#${p.tag}</span></div>` : ''}
              </div>
            </div>

            <div class="px-3 py-2 border-top d-flex justify-content-between text-muted" style="font-size:11px;">
              <span>${fmtNum(p.likes)} إعجاب</span>
              <span>${p.comments} تعليق · ${p.reposts} إعادة نشر</span>
            </div>

            <div class="row g-0 border-top text-center px-2 py-1">
              <div class="col-3">
                <button class="btn btn-light border-0 w-100 react-btn ${p.liked ? 'liked' : ''}" onclick="toggleLike('${p.id}')">إعجاب</button>
              </div>
              <div class="col-3">
                <button class="btn btn-light border-0 w-100 react-btn">تعليق</button>
              </div>
              <div class="col-3">
                <button class="btn btn-light border-0 w-100 react-btn">إعادة نشر</button>
              </div>
              <div class="col-3">
                <button class="btn btn-light border-0 w-100 react-btn">إرسال</button>
              </div>
            </div>
          </div>
        `;
      }).join('');
    }

    function toggleLike(id) {
      const p = posts.find(x => x.id === id);
      if (!p) return;

      p.liked = !p.liked;
      p.likes += p.liked ? 1 : -1;

      savePosts();
      renderFeed();
    }

    function deletePost(id) {
      posts = posts.filter(p => p.id !== id);
      savePosts();
      renderFeed();
      updateViews();
    }

    function openModal() {
      document.getElementById('postModal').classList.add('open');
      setTimeout(() => document.getElementById('postTa').focus(), 50);
    }

    function closeModal() {
      document.getElementById('postModal').classList.remove('open');
      document.getElementById('postTa').value = '';
      document.getElementById('pubBtn').disabled = true;
    }

    document.getElementById('postModal').addEventListener('click', function(e) {
      if (e.target === this) closeModal();
    });

    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') closeModal();
    });

    function addEmoji() {
      const ta = document.getElementById('postTa');
      ta.value += EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
      ta.dispatchEvent(new Event('input'));
      ta.focus();
    }

    function publishPost() {
      const text = document.getElementById('postTa').value.trim();
      if (!text || !currentUser) return;

      const name = currentUser.name || currentUser.email || 'مستخدم';
      const ini = name.split(' ').map(p => p[0]).join('').slice(0,2) || '?';

      posts.unshift({
        id: 'up' + Date.now(),
        mine: true,
        author: name,
        ini,
        hl: currentUser.headline || 'مستخدم LinkedIn',
        time: 'الآن',
        color: '#0A66C2',
        tag: '',
        text,
        likes: 0,
        comments: 0,
        reposts: 0,
        liked: false
      });

      savePosts();
      closeModal();
      renderFeed();
      updateViews();

      window.scrollTo({
        top: document.getElementById('feed').offsetTop - 80,
        behavior: 'smooth'
      });
    }

    function renderPeople() {
      const c = document.getElementById('peopleSidebar');
      c.innerHTML = '';

      PEOPLE.forEach((p, i) => {
        const color = COLORS[i % COLORS.length];
        const lbl = p.state === 'done' ? 'متصل ✓' : p.state === 'sent' ? 'تم الإرسال' : '+ تواصل';
        const cls = p.state === 'done'
          ? 'btn btn-sm btn-primary-subtle text-primary border-primary rounded-pill'
          : p.state === 'sent'
          ? 'btn btn-sm btn-outline-secondary rounded-pill'
          : 'btn btn-sm btn-outline-primary rounded-pill';

        const row = document.createElement('div');
        row.className = 'd-flex align-items-center gap-2 px-3 py-2';

        row.innerHTML = `
          <div class="av-circle" style="width:44px;height:44px;font-size:14px;background:${color}1a;color:${color}">
            ${p.ini}
          </div>

          <div class="flex-grow-1 overflow-hidden">
            <p class="fw-bold mb-0" style="font-size:12px;">${p.name}</p>
            <p class="text-muted mb-0 text-truncate" style="font-size:11px;">${p.sub}</p>
            <p class="text-muted mb-0" style="font-size:11px;">${p.mutual}</p>
          </div>

          <button class="${cls}" onclick="toggleConnect(${p.id})">${lbl}</button>
        `;

        c.appendChild(row);
      });
    }

    function toggleConnect(id) {
      const p = PEOPLE.find(x => x.id === id);
      if (!p) return;

      p.state = p.state === 'none' ? 'sent' : p.state === 'sent' ? 'done' : 'none';

      saveConnections();
      renderPeople();
    }

    function logout() {
      localStorage.removeItem('linkedin_session');
      sessionStorage.removeItem('linkedin_session');
      window.location.href = './Login.html';
    }