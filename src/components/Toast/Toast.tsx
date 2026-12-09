import { toastMsg } from '../../service/appService';
import './Toast.css';

export function Toast() {
  return (
    <div class={`kv-toast ${toastMsg() ? 'show' : ''}`}>
      {toastMsg() || 'Copied'}
    </div>
  );
}