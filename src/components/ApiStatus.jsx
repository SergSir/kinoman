import { RefreshCw, LoaderCircle, CircleAlert } from 'lucide-react';
import { useCinema } from '../CinemaContext';
import { filmCount } from '../lib/model';

export default function ApiStatus({ showSuccess = false }) {
  const { status, remote, reload } = useCinema();

  if (status === 'loading') {
    return <p className="api" role="status"><LoaderCircle className="spin" size={18} /> Загружаем фильмы Studio Ghibli…</p>;
  }
  if (status === 'success' && !showSuccess) return null;

  return (
    <div className={'api api-' + status} role={status === 'error' ? 'alert' : 'status'}>
      {status === 'error' && <><CircleAlert size={18} /><span>Не удалось обновить Studio Ghibli. Показаны сохранённые данные.</span></>}
      {status === 'empty' && <span>Studio Ghibli вернула пустой список.</span>}
      {status === 'success' && <span>Studio Ghibli · Загружено {filmCount(remote.length)}</span>}
      <button onClick={reload}><RefreshCw size={15} />{status === 'success' ? 'Обновить' : 'Повторить'}</button>
    </div>
  );
}
