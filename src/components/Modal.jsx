import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

export default function Modal({ title, close, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    node.showModal();
    return () => node.close();
  }, []);
  return (
    <dialog ref={ref} aria-labelledby="modal-heading" onCancel={close}>
      <div className="between">
        <h2 id="modal-heading">{title}</h2>
        <button type="button" className="close" aria-label="Закрыть" onClick={close}><X /></button>
      </div>
      {children}
    </dialog>
  );
}
