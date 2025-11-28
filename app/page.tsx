'use client';
import Image from 'next/image';
import { useState, useEffect, useRef } from 'react';
import './sed.css';

export default function Home() {
  const [showBubbles, setShowBubbles] = useState(false);
  const [quizAnswerSelected, setQuizAnswerSelected] = useState(false);
  const [correctAnswer, setCorrectAnswer] = useState(false);
  const natureContentRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const bubblesRef = useRef<HTMLDivElement>(null);
  const floatingBubblesRef = useRef<HTMLDivElement>(null);



  // 创建浮动泡泡背景
  useEffect(() => {
    const createFloatingBubbles = () => {
      if (!floatingBubblesRef.current) return;
      
      const container = floatingBubblesRef.current;
      container.innerHTML = '';
      
      for (let i = 0; i < 20; i++) {
        const bubble = document.createElement('div');
        bubble.className = 'floating-bubble';
        
        // 随机大小、位置和动画
        const size = Math.random() * 150 + 50;
        const posX = Math.random() * 100;
        const delay = Math.random() * 10;
        const duration = Math.random() * 20 + 10;
        
        bubble.style.width = `${size}px`;
        bubble.style.height = `${size}px`;
        bubble.style.left = `${posX}%`;
        bubble.style.animationDelay = `${delay}s`;
        bubble.style.animationDuration = `${duration}s`;
        
        container.appendChild(bubble);
      }
    };
    
    createFloatingBubbles();
  }, []);

  // 滑动出现效果
  useEffect(() => {
    const slideUpContent = () => {
      if (!natureContentRef.current) return;
      
      const contentElement = natureContentRef.current;
      const contentPosition = contentElement.getBoundingClientRect().top;
      const screenPosition = window.innerHeight / 1.3;
      
      if (contentPosition < screenPosition) {
        contentElement.classList.add('slide-up');
      }
    };
    
    window.addEventListener('scroll', slideUpContent);
    // 初始触发一次
    setTimeout(slideUpContent, 500);
    
    return () => {
      window.removeEventListener('scroll', slideUpContent);
    };
  }, []);

  // 图片脉冲动画
  useEffect(() => {
    const interval = setInterval(() => {
      if (triggerRef.current) {
        const image = triggerRef.current.querySelector('.trigger-image');
        if (image) {
          image.classList.toggle('pulse');
        }
      }
    }, 3000);
    
    return () => clearInterval(interval);
  }, []);

  // 切换泡泡显示
  const toggleBubbles = () => {
    setShowBubbles(!showBubbles);
  };

  // 检查答案
  const checkAnswer = (element: HTMLDivElement, result: string) => {
    if (quizAnswerSelected) return;
    
    setQuizAnswerSelected(true);
    setCorrectAnswer(result === 'correct');
    
    if (element.parentElement) {
      const options = Array.from(element.parentElement.children);
      options.forEach(opt => {
        const htmlElement = opt as HTMLElement;
        htmlElement.classList.remove('correct', 'incorrect');
        htmlElement.style.pointerEvents = 'none';
      });
      
      element.classList.add(result);
      
      // 显示正确答案
      if (result === 'incorrect' && options.length > 0) {
        options[0].classList.add('correct');
      }
    }
  };

  // 平滑滚动
  const handleSmoothScroll = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <div>
      {/* 浮动泡泡背景 */}
      <div className="floating-bubbles" ref={floatingBubblesRef}></div>
      
      <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', margin: '0 auto' }}>
        <h1>🌿 人与自然和谐共生 🌿</h1>
        <p style={{ fontSize: '1.2rem', marginBottom: '10px', color: '#e8f5e9' }}>探索人与自然和谐共生的奥秘</p>
      </div>
      
      <div className="trigger-area" onClick={toggleBubbles} ref={triggerRef} style={{ marginTop: '2cm' }}>
      </div>
      
      <div className={`bubble-container ${showBubbles ? 'show-bubbles' : ''}`} ref={bubblesRef} style={{ marginTop: '2cm' }}>
        {/* 6个链接圆形 */}
        <a href="https://gs.ctrip.com/html5/you/travels/110000/4106445.html" className="bubble" style={{ left: '10%', top: '5%', transitionDelay: '0.1s' }}>生态</a>
        <a href="https://www.mee.gov.cn/ywgz/fgbz/xzfg/201805/t20180516_440442.shtml" className="bubble" style={{ left: '25%', top: '0%', transitionDelay: '0.2s' }}>保护</a>
        <a href="https://www.xueshu.com/sci/48982/03.html" className="bubble" style={{ left: '40%', top: '5%', transitionDelay: '0.3s' }}>可持续</a>
        <a href="https://www.mee.gov.cn/xxgk/hjyw/202401/W020240123333807288143.pdf" className="bubble" style={{ left: '55%', top: '0%', transitionDelay: '0.4s' }}>生物</a>
        <a href="https://baike.baidu.com/item/%E8%87%AA%E7%84%B6%E7%8E%AF%E5%A2%83/5641146" className="bubble" style={{ left: '70%', top: '5%', transitionDelay: '0.5s' }}>环境</a>
        <a href="https://lzw.cmc.gov.cn/llyj/art/2025/art_e4dd551bb1c744aca392829659c63703.html" className="bubble" style={{ left: '85%', top: '0%', transitionDelay: '0.6s' }}>和谐</a>
      </div>
      
      {/* 数据统计部分 */}
      <div className="stats-section">
        <h3 style={{ textAlign: 'center', color: 'white', marginBottom: '15px' }}>📊 环境数据统计</h3>
        <div className="stats-grid">
          <div className="stat-item">
            <div className="stat-number">75%</div>
            <div>陆地表面已被人类活动改变</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">1M+</div>
            <div>物种面临灭绝威胁</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">30%</div>
            <div>全球森林覆盖率目标</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">85%</div>
            <div>湿地面积已经消失</div>
          </div>
        </div>
      </div>
      
      <div className="nature-content" ref={natureContentRef}>
        <div className="content-card">
          <h3>生态系统平衡</h3>
          <p>生态系统是地球上生命的基础，维持着生物多样性和生态平衡。人类活动对生态系统的影响日益显著，我们需要采取行动保护这些脆弱的系统。健康的生态系统能够提供清洁的空气和水源，维持气候稳定，并为人类提供食物和资源。</p>
        </div>
        
        <div className="content-card">
          <h3>自然保护行动</h3>
          <p>从植树造林到野生动物保护，每个人都可以为保护自然环境贡献力量。了解当地保护项目，参与志愿者活动，共同守护我们的地球家园。保护行动包括建立自然保护区、恢复退化生态系统、保护濒危物种等多种形式。</p>
        </div>
        
        <div className="content-card">
          <h3>可持续发展</h3>
          <p>可持续发展理念强调在满足当代需求的同时，不损害后代满足其需求的能力。从能源使用到消费习惯，我们都能为可持续发展做出贡献。可持续发展包括经济、社会和环境三个维度，需要平衡发展、公平和环境保护的关系。</p>
        </div>
        
        <div className="content-card">
          <h3>生物多样性</h3>
          <p>地球上的生物多样性是人类赖以生存的基础。保护濒危物种、维护栖息地完整性，对于维持生态系统的健康和稳定至关重要。生物多样性包括遗传多样性、物种多样性和生态系统多样性三个层次，每个层次都对地球生命支持系统有重要贡献。</p>
        </div>
        
        <div className="content-card">
          <h3>环境保护</h3>
          <p>减少污染、节约资源、垃圾分类，这些日常行动都能有效保护环境。了解环境问题，培养环保意识，共同建设绿色家园。环境保护需要从个人、社区、国家和全球多个层面共同努力，解决空气污染、水污染、土壤退化等环境问题。</p>
        </div>
        
        <div className="content-card">
          <h3>人与自然和谐</h3>
          <p>人类与自然的关系应该是和谐共生的。通过生态旅游、自然教育等方式，我们可以更好地理解和尊重自然，实现人与自然的和谐发展。和谐共生意味着人类发展要考虑生态承载力，在保护中发展，在发展中保护，建立人与自然的新型关系。</p>
        </div>
      </div>
      
      {/* 时间轴部分 */}
      <div className="timeline-section">
        <h3 style={{ textAlign: 'center', color: 'white', marginBottom: '15px' }}>📅 环境保护里程碑</h3>
        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-date">1972年</div>
            <div>联合国人类环境会议，开启全球环境保护新纪元</div>
          </div>
          <div className="timeline-item">
            <div className="timeline-date">1992年</div>
            <div>里约地球峰会，通过《21世纪议程》</div>
          </div>
          <div className="timeline-item">
            <div className="timeline-date">2015年</div>
            <div>通过联合国可持续发展目标</div>
          </div>
          <div className="timeline-item">
            <div className="timeline-date">2020年</div>
            <div>全球碳中和目标提出，推动绿色转型</div>
          </div>
        </div>
      </div>
      
      {/* 互动问答部分 */}
      <div className="interactive-section">
        <h3 style={{ textAlign: 'center', color: 'white', marginBottom: '15px' }}>❓ 环保知识问答</h3>
        <div className="quiz-container">
          <div className="quiz-question">1. 以下哪种行为最有利于保护生物多样性？</div>
          <div className="quiz-options">
            <div 
              className="quiz-option" 
              onClick={(e) => checkAnswer(e.target as HTMLDivElement, 'correct')}
              style={{ pointerEvents: quizAnswerSelected ? 'none' : 'auto' }}
            >
              A. 建立自然保护区
            </div>
            <div 
              className="quiz-option" 
              onClick={(e) => checkAnswer(e.target as HTMLDivElement, 'incorrect')}
              style={{ pointerEvents: quizAnswerSelected ? 'none' : 'auto' }}
            >
              B. 大量使用化肥
            </div>
            <div 
              className="quiz-option" 
              onClick={(e) => checkAnswer(e.target as HTMLDivElement, 'incorrect')}
              style={{ pointerEvents: quizAnswerSelected ? 'none' : 'auto' }}
            >
              C. 过度开发土地
            </div>
            <div 
              className="quiz-option" 
              onClick={(e) => checkAnswer(e.target as HTMLDivElement, 'incorrect')}
              style={{ pointerEvents: quizAnswerSelected ? 'none' : 'auto' }}
            >
              D. 单一作物种植
            </div>
          </div>
        </div>
      </div>
      
      <div className="footer" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '100%', maxWidth: '1000px', margin: '0 auto', padding: '20px' }}>
        <div className="footer-content" style={{ textAlign: 'center', marginBottom: '15px' }}>
          <p>人与自然和谐共生</p>
          <p>探索人与自然和谐共生的奥秘</p>
        </div>
        <div className="footer-links">
          <a href="#" onClick={(e) => handleSmoothScroll(e, '#')}>关于我们</a>
          <a href="#" onClick={(e) => handleSmoothScroll(e, '#')}>联系方式</a>
          <a href="#" onClick={(e) => handleSmoothScroll(e, '#')}>隐私政策</a>
          <a href="#" onClick={(e) => handleSmoothScroll(e, '#')}>使用条款</a>
        </div>
        <div style={{ backgroundColor: 'rgba(0, 0, 0, 0.3)', padding: '10px 20px', borderRadius: '8px', marginTop: '15px', width: 'fit-content', textAlign: 'center' }}>
          <p>© 2023 人与自然研究中心 版权所有</p>
        </div>
      </div>
    </div>
  );
}