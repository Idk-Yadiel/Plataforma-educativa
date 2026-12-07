import { useEffect } from 'react';
import { X, CalendarDays, MapPin, UsersRound, BookOpen, Landmark, ExternalLink } from 'lucide-react';
import historyDocument from '../assets/historia-centro-mayaje.pdf?inline';

export default function SchoolStoryModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [open, onClose]);

  return (
    <>
      {open && (
        <div
          className="school-story-backdrop modal-enter"
          onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}
        >
          <section
            className="school-story-modal dialog-enter"
            role="dialog"
            aria-modal="true"
            aria-labelledby="school-story-title"
          >
            <header className="school-story-head">
              <div>
                <span className="eyebrow"><BookOpen size={14} /> HISTORIA DEL CENTRO</span>
                <h2 id="school-story-title">Centro Educativo <span>MAYAJE</span></h2>
                <p>Una comunidad que aprende con conocimiento, valores y propósito.</p>
              </div>
              <button className="icon-btn close-btn" type="button" onClick={onClose} aria-label="Cerrar historia"><X size={18} /></button>
            </header>

            <div className="school-story-body">
              <div className="school-story-intro">
                <span className="school-story-year">1995</span>
                <p>El Centro Educativo MAYAJE nació en Villa Tropicalia, Santo Domingo Este. Su propuesta une el aprendizaje académico con el desarrollo espiritual, ético y moral de sus estudiantes.</p>
              </div>

              <div className="school-story-facts">
                <article><CalendarDays size={17} /><span><small>Fundado en</small><b>1995</b></span></article>
                <article><MapPin size={17} /><span><small>Ubicación</small><b>Villa Tropicalia, Santo Domingo Este</b></span></article>
                <article><UsersRound size={17} /><span><small>Fundadores</small><b>Joel Bierd Jiménez y Juana Oviedo Sánchez de Bierd</b></span></article>
                <article><BookOpen size={17} /><span><small>El nombre MAYAJE</small><b>Se formó con las iniciales de sus fundadores</b></span></article>
              </div>

              <blockquote className="school-story-motto">«Instruyendo al niño para servir a Dios y a la Patria»</blockquote>

              <article className="school-story-milestone">
                <Landmark size={18} />
                <div><b>Aprender también fuera del aula</b><p>En marzo de 2023, estudiantes visitaron el Senado de la República para acercarse a las instituciones democráticas y a la formación ciudadana.</p></div>
              </article>

              <p className="school-story-source-note">Resumen basado en el documento histórico compartido. El documento señala que la cronología pública no recoge todas las etapas del centro y recomienda validar los datos históricos con sus archivos institucionales.</p>
              <a className="school-story-source-link" href={historyDocument} target="_blank" rel="noreferrer">Consultar el documento histórico <ExternalLink size={14} /></a>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
