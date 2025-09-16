'use client';
import { useAccountOverlay } from '../context/AccountOverlayContext';
import AccountOverlay from './AccountOverlay';

export default function OverlaySlot() {
  const { visible, close } = useAccountOverlay();
  return <AccountOverlay visible={visible} onHide={close} />;
}
