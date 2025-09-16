'use client';
import { Dialog } from 'primereact/dialog';

export default function AccountOverlay({ visible, onHide }) {
  return (
    <Dialog
      header="Tài khoản"
      visible={visible}
      onHide={onHide}
      style={{ width: '30vw' }}
      modal
    >
      <p>Tên: Nguyễn Văn A</p>
      <p>Email: nguyenvana@example.com</p>
    </Dialog>
  );
}
