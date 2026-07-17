// ============================================
// NUEVEFLIX Analytics Dashboard
// Componente de analítica de aprendizaje
// con visualizaciones de maestría y progreso
// ============================================

import { getStudyStreak, getOverallMastery } from '../services/aiService.js';

export function renderAnalyticsBento(enrollments, allCourses, progressFn, studentId) {
  const enrolled = enrollments || [];
  const streak = getStudyStreak();
  const overallMastery = getOverallMastery(studentId, enrolled, progressFn);
  
  // Calcular velocidad de aprendizaje (simulada)
  const learningVelocityPoints = generateLearningVelocityData();
  const chartPath = generateSVGPath(learningVelocityPoints);
  
  const coursesInProgress = enrolled.filter(e => {
    const p = progressFn(e.courseId, studentId);
    return p.percentage > 0 && p.percentage < 100;
  });
  const coursesCompleted = enrolled.filter(e => {
    const p = progressFn(e.courseId, studentId);
    return p.percentage === 100;
  });
  
  return \`
    <section class="mb-8">
      <div class="flex items-center gap-2 mb-6">
        <span class="material-symbols-outlined text-primary-container" style="font-variation-settings: 'FILL' 1;">psychology</span>
        <h2 style="font-family:'Sora',sans-serif; font-size:18px; font-weight:600; color:#e5e2e1;">Panel de Progreso con Analítica IA</h2>
      </div>
      
      <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap:16px; margin-bottom:16px;">
        
        <!-- Maestría Global -->
        <div style="background:#1A1A1A; border:1px solid rgba(255,255,255,0.08); border-radius:12px; padding:20px; display:flex; flex-direction:column; justify-content:space-between;">
          <div style="font-family:'Inter',sans-serif; font-size:11px; font-weight:700; color:#e4bdbc; text-transform:uppercase; letter-spacing:0.05em; margin-bottom:12px;">Índice de Maestría</div>
          <div style="display:flex; align-items:flex-end; gap:12px;">
            <span style="font-family:'Sora',sans-serif; font-size:48px; font-weight:700; color:white; line-height:1;">\${overallMastery}%</span>
            <span style="color:#D62839; font-size:12px; display:flex; align-items:center; gap:2px; margin-bottom:8px;">
              <span class="material-symbols-outlined" style="font-size:14px;">trending_up</span> +5%
            </span>
          </div>
          <div style="width:100%; background:#2A2A2A; height:6px; border-radius:9999px; margin-top:12px; overflow:hidden;">
            <div style="height:100%; border-radius:9999px; background:linear-gradient(90deg, #D62839 0%, #F03A4C 100%); width:\${overallMastery}%; box-shadow:0 0 8px rgba(214,40,57,0.5);"></div>
          </div>
        </div>
        
        <!-- Racha de Estudio -->
        <div style="background:#1A1A1A; border:1px solid rgba(255,255,255,0.08); border-radius:12px; padding:20px;">
          <div style="font-family:'Inter',sans-serif; font-size:11px; font-weight:700; color:#e4bdbc; text-transform:uppercase; letter-spacing:0.05em; margin-bottom:12px;">Racha de Estudio</div>
          <div style="display:flex; align-items:center; gap:8px;">
            <span style="font-size:32px;">🔥</span>
            <div>
              <div style="font-family:'Sora',sans-serif; font-size:36px; font-weight:700; color:white; line-height:1;">\${streak}</div>
              <div style="font-family:'Inter',sans-serif; font-size:12px; color:#e4bdbc;">días consecutivos</div>
            </div>
          </div>
          <div style="margin-top:12px; font-size:11px; color:#5b403f;">\${streak > 0 ? '¡Sigue así! Cada día cuenta.' : 'Estudia hoy para iniciar tu racha.'}</div>
        </div>
        
        <!-- Estadísticas rápidas -->
        <div style="background:#1A1A1A; border:1px solid rgba(255,255,255,0.08); border-radius:12px; padding:20px;">
          <div style="font-family:'Inter',sans-serif; font-size:11px; font-weight:700; color:#e4bdbc; text-transform:uppercase; letter-spacing:0.05em; margin-bottom:12px;">Estadísticas</div>
          <div style="display:flex; flex-direction:column; gap:12px;">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <span style="font-size:13px; color:#e4bdbc;">Cursos activos</span>
              <span style="font-size:18px; font-weight:700; color:#D62839;">\${coursesInProgress.length}</span>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <span style="font-size:13px; color:#e4bdbc;">Completados</span>
              <span style="font-size:18px; font-weight:700; color:#46d369;">\${coursesCompleted.length}</span>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <span style="font-size:13px; color:#e4bdbc;">Total inscritos</span>
              <span style="font-size:18px; font-weight:700; color:#e5e2e1;">\${enrolled.length}</span>
            </div>
          </div>
        </div>
        
      </div>
      
      <!-- Gráfico de Velocidad de Aprendizaje (SVG Inline) -->
      <div style="background:#1A1A1A; border:1px solid rgba(255,255,255,0.08); border-radius:12px; padding:20px;">
        <div style="font-family:'Inter',sans-serif; font-size:11px; font-weight:700; color:#e4bdbc; text-transform:uppercase; letter-spacing:0.05em; margin-bottom:16px;">Velocidad de Aprendizaje — Últimos 30 días</div>
        <svg viewBox="0 0 400 80" style="width:100%; height:80px;" preserveAspectRatio="none">
          <!-- Grid lines -->
          <line x1="0" y1="20" x2="400" y2="20" stroke="rgba(255,255,255,0.05)" stroke-width="1"/>
          <line x1="0" y1="40" x2="400" y2="40" stroke="rgba(255,255,255,0.05)" stroke-width="1"/>
          <line x1="0" y1="60" x2="400" y2="60" stroke="rgba(255,255,255,0.05)" stroke-width="1"/>
          <!-- Area fill -->
          <path d="\${chartPath} L400,80 L0,80 Z" fill="rgba(214,40,57,0.08)"/>
          <!-- Line -->
          <path d="\${chartPath}" fill="none" stroke="#D62839" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Data points -->
          \${learningVelocityPoints.filter((_, i) => i % 4 === 0).map(p => 
            \`<circle cx="\${p.x}" cy="\${p.y}" r="3" fill="#D62839" />\`
          ).join('')}
        </svg>
        <div style="display:flex; justify-content:space-between; font-size:10px; color:#5b403f; margin-top:4px;">
          <span>Hace 30 días</span><span>Hace 15 días</span><span>Hoy</span>
        </div>
      </div>
    </section>
  \`;
}

function generateLearningVelocityData() {
  // Genera datos de velocidad de aprendizaje simulados (30 puntos)
  const saved = localStorage.getItem('nf_learning_velocity');
  if (saved) return JSON.parse(saved);
  
  const points = [];
  let y = 60;
  for (let i = 0; i < 30; i++) {
    y = Math.max(10, Math.min(70, y + (Math.random() - 0.45) * 15));
    points.push({
      x: (i / 29) * 400,
      y: 80 - y,
    });
  }
  localStorage.setItem('nf_learning_velocity', JSON.stringify(points));
  return points;
}

function generateSVGPath(points) {
  if (points.length === 0) return '';
  let d = \`M\${points[0].x},\${points[0].y}\`;
  for (let i = 1; i < points.length; i++) {
    const cp1x = (points[i - 1].x + points[i].x) / 2;
    d += \` C\${cp1x},\${points[i - 1].y} \${cp1x},\${points[i].y} \${points[i].x},\${points[i].y}\`;
  }
  return d;
}

export function renderAIRecommendationCard(recommendations, onCourseClick) {
  if (!recommendations || recommendations.length === 0) return '';
  
  return \`
    <section style="margin-bottom:24px; background:#1A1A1A; border:1px solid rgba(255,255,255,0.08); border-radius:12px; padding:20px; border-left:4px solid #D62839;">
      <div style="display:flex; align-items:flex-start; gap:16px;">
        <div style="background:rgba(214,40,57,0.15); padding:12px; border-radius:50%; flex-shrink:0;">
          <span class="material-symbols-outlined" style="color:#D62839; font-size:20px; font-variation-settings:'FILL' 1;">auto_awesome</span>
        </div>
        <div style="flex:1;">
          <h3 style="font-family:'Sora',sans-serif; font-size:16px; font-weight:600; color:#e5e2e1; margin-bottom:8px;">Recomendaciones IA para fortalecer competencias</h3>
          <p style="font-family:'Inter',sans-serif; font-size:14px; color:#e4bdbc; line-height:1.6; margin-bottom:12px;">
            Basado en tu perfil de aprendizaje y tu progreso reciente, nuestra IA sugiere estos cursos para complementar tu ruta de aprendizaje personalizada:
          </p>
          <div style="display:flex; flex-wrap:wrap; gap:8px;">
            \${recommendations.slice(0, 3).map(c => \`
              <button class="nf-course-rec-btn" data-course-id="\${c.id}" 
                      style="background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.1); border-radius:6px; padding:8px 12px; color:#e5e2e1; font-size:12px; font-weight:600; cursor:pointer; transition:all 0.2s; text-align:left;">
                <div style="color:#D62839; font-size:10px; text-transform:uppercase; letter-spacing:0.05em; margin-bottom:2px;">\${c.level}</div>
                \${c.title}
              </button>
            \`).join('')}
          </div>
        </div>
      </div>
    </section>
  \`;
}
