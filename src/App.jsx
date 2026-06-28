import './App.css'

function App() {
  return (
    <div className="site">
      <header className="header">
        <div className="brand">Gino Liu</div>

        <nav className="nav">
          <a href="#about">關於我</a>
          <a href="#courses">課程</a>
          <a href="#knowledge">知識</a>
          <a href="#resources">資源</a>
          <a href="#cases">成果</a>
          <a href="#contact">聯絡我</a>
        </nav>
      </header>

      <main>
        <section className="section hero">
          <p className="eyebrow">數位生產力教育者與轉型顧問</p>

          <h1>❤️科技改善工作，時間留給人生，努力準時下班。❤️</h1>

          <p className="hero-text">
            協助個人與企業善用數位科技、資料分析與生成式 AI，
            提升工作效率，建立可持續成長的數位能力。🦊
          </p>

          <div className="hero-actions">
            <a className="button primary" href="#courses">了解我的課程</a>
            <a className="button secondary" href="#contact">聯絡合作</a>
          </div>
        </section>

        <section id="about" className="section">
          <p className="section-label">About</p>
          <h2>關於我</h2>

          <p>
            我是 Gino Liu，一位數位生產力教育者與轉型顧問。
            長期協助上班族、企業與教育單位，將 Excel、Power BI、
            Power Query、流程自動化與生成式 AI，轉化為可以理解、
            可以操作、可以落地的工作方法。
          </p>

          <div className="highlight-grid">
            <div className="highlight-card">將複雜技術變簡單</div>
            <div className="highlight-card">重視實務落地應用</div>
            <div className="highlight-card">陪伴學習與成長</div>
          </div>
        </section>

        <section id="courses" className="section">
          <p className="section-label">Courses</p>
          <h2>課程與服務</h2>

          <p>
            以企業內訓、公開課程與顧問輔導形式，
            協助學員把數位工具轉化為真正可用的工作成果。
          </p>

          <div className="card-grid">
            <div className="card">
              <h3>AI 職場應用</h3>
              <p>學習如何使用生成式 AI 協助寫作、分析、簡報、流程與知識整理。</p>
            </div>

            <div className="card">
              <h3>Excel 資料分析</h3>
              <p>從資料整理、函數、樞紐分析到報表自動化，建立職場資料處理能力。</p>
            </div>

            <div className="card">
              <h3>Power BI 戰情室</h3>
              <p>建立互動式儀表板，協助企業用數據追蹤 KPI 與管理決策。</p>
            </div>

            <div className="card">
              <h3>流程自動化</h3>
              <p>運用 Power Query、Power Automate 與 PAD，減少重複性工作。</p>
            </div>
          </div>
        </section>

        <section id="knowledge" className="section">
          <p className="section-label">Knowledge</p>
          <h2>知識分享</h2>

          <p>
            分享 Excel、Power BI、資料分析、流程自動化與生成式 AI 的職場實務應用。
          </p>

          <div className="card-grid">
            <div className="card">
              <h3>Excel 報表自動化</h3>
              <p>如何把重複整理報表的工作，轉換成更穩定、可維護的自動化流程。</p>
            </div>

            <div className="card">
              <h3>Power BI KPI 儀表板</h3>
              <p>如何用儀表板協助主管快速掌握營運重點、異常狀況與改善方向。</p>
            </div>

            <div className="card">
              <h3>生成式 AI 職場應用</h3>
              <p>如何用 AI 協助寫作、摘要、分析、簡報與工作流程設計。</p>
            </div>
          </div>
        </section>

        <section id="resources" className="section">
          <p className="section-label">Resources</p>
          <h2>學習資源</h2>

          <p>
            提供實務練習檔、教學範例與 Prompt 模板，
            協助學員課後持續練習與應用。
          </p>

          <div className="card-grid">
            <div className="card">
              <h3>Excel 練習檔</h3>
              <p>適合用來練習資料整理、函數、樞紐分析與報表自動化。</p>
            </div>

            <div className="card">
              <h3>Power BI 範例</h3>
              <p>用範例資料學習 KPI、視覺化圖表與管理儀表板設計。</p>
            </div>

            <div className="card">
              <h3>AI Prompt 模板</h3>
              <p>整理常用的 AI 提問架構，協助工作者更快完成任務。</p>
            </div>
          </div>
        </section>

        <section id="cases" className="section">
          <p className="section-label">Cases</p>
          <h2>成果案例</h2>

          <p>
            透過教學、顧問與實作輔導，協助學習者與企業將工具轉化為實際工作成果。
          </p>

          <div className="card-grid">
            <div className="card">
              <h3>企業內訓</h3>
              <p>協助企業員工學習 Excel、Power BI、AI 工具與流程自動化，提升日常工作效率。</p>
            </div>

            <div className="card">
              <h3>報表自動化</h3>
              <p>協助團隊改善重複性報表整理流程，降低人工處理時間與錯誤風險。</p>
            </div>

            <div className="card">
              <h3>資料分析導入</h3>
              <p>協助企業建立 KPI、儀表板與資料分析流程，讓報表能支援管理決策。</p>
            </div>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <p className="section-label">Contact</p>
          <h2>聯絡我</h2>

          <p>
            歡迎洽詢企業內訓、課程合作、顧問輔導與數位轉型專案。
          </p>

          <div className="contact-card">
            <p><strong>🐶Email：</strong>Gino@cii.tw</p>
            <p><strong>合作方向：</strong>企業內訓｜顧問輔導｜課程邀約｜資料分析導入</p>
            <p><strong>專業主題：</strong>Excel｜Power BI｜Power Query｜生成式 AI｜流程自動化</p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 Gino Liu. All rights reserved. 風清雲集 怡然心中 </p>
      </footer>
    </div>
  )
}

export default App