import React, { useState } from 'react';
import {
  ShoppingBag,
  Tag,
  Truck,
  Plus,
  Minus,
  ArrowRight,
  ShoppingCart,
  X,
  ChevronDown,
  Check,
} from 'lucide-react';
import { ViewportMode } from '../../types/assessment';

interface SysDEVMerchSiteProps {
  discoveredBugIds: number[];
  onDiscoverBug: (id: number) => void;
  viewportMode: ViewportMode;
  onInspect?: (e: React.MouseEvent, isBug: boolean, title: string, bugId?: number) => void;
}

export const SysDEVMerchSite: React.FC<SysDEVMerchSiteProps> = ({
  discoveredBugIds,
  onDiscoverBug,
  viewportMode,
  onInspect,
}) => {
  const [jacketQty, setJacketQty] = useState<number>(0);
  const [jacketOption, setJacketOption] = useState<'standard' | 'embroidered'>('standard');
  const [lanyardQty, setLanyardQty] = useState<number>(0);
  const [promoCodeInput, setPromoCodeInput] = useState<string>('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [hasLanyardBadgeDesync, setHasLanyardBadgeDesync] = useState<boolean>(false);
  const [inlineNotice, setInlineNotice] = useState<{
    type: 'info' | 'error' | 'success';
    text: string;
  } | null>(null);

  const handleContextMenu = (e: React.MouseEvent, isBug: boolean, title: string, bugId?: number) => {
    e.preventDefault();
    e.stopPropagation();
    if (onInspect) {
      onInspect(e, isBug, title, bugId);
    } else if (isBug && bugId) {
      onDiscoverBug(bugId);
    }
  };

  const isBugDiscovered = (id: number) => discoveredBugIds.includes(id);

  // Bug #11: Selecting embroidered jumps unit price from ₱1,200 to ₱12,000 instead of ₱1,300.
  const jacketUnitPrice = jacketOption === 'embroidered' ? 12000 : 1200;
  const lanyardUnitPrice = 150;

  // Bug #7: Negative jacketQty reduces subtotal.
  const subtotal = jacketQty * jacketUnitPrice + lanyardQty * lanyardUnitPrice;
  const computedVat = Math.round(subtotal * 0.12);

  // Bug #10: Charges ₱150 delivery even when subtotal exceeds ₱1,500.
  const hasCartItems = jacketQty !== 0 || lanyardQty !== 0;
  const deliveryFee = hasCartItems ? 150 : 0;

  // Bug #8: SYSDEV50 adds ₱50 instead of deducting ₱50.
  const voucherAdjustment = appliedPromo === 'SYSDEV50' ? 50 : 0;
  const grandTotal = subtotal + computedVat + deliveryFee + voucherAdjustment;

  // Bug #12: lanyardQty jumps by +3 on add, so both the lanyard counter and navbar cart badge jump by +3.
  const badgeCount = Math.max(0, jacketQty) + lanyardQty;

  const showNotice = (text: string, type: 'info' | 'error' | 'success' = 'info') => {
    setInlineNotice({ type, text });
    setTimeout(() => setInlineNotice((prev) => (prev?.text === text ? null : prev)), 4000);
  };

  const handleJacketDecrement = () => {
    setJacketQty((prev) => prev - 1);
  };

  const handleJacketIncrement = () => {
    setJacketQty((prev) => prev + 1);
  };

  const handleAddLanyard = (e: React.MouseEvent) => {
    e.stopPropagation();
    // Bug #12: Adding a lanyard increments both its quantity and the navbar cart badge by +3 instead of +1.
    setLanyardQty((prev) => prev + 3);
    setHasLanyardBadgeDesync(true);
  };

  const handleRemoveLanyard = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLanyardQty((prev) => Math.max(0, prev - 1));
  };

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCodeInput.trim().toUpperCase() === 'SYSDEV50') {
      setAppliedPromo('SYSDEV50');
      setPromoCodeInput('');
      setInlineNotice(null);
    } else {
      showNotice('Invalid promo code. Try SYSDEV50 for the student discount.', 'error');
    }
  };

  const handleOrder = () => {
    if (!hasCartItems) {
      showNotice('Add an item to your cart before placing an order.', 'error');
      return;
    }
    showNotice('Order placed! Thank you for supporting SAMAHAN SysDEV.', 'success');
  };

  const isBug7Triggered = jacketQty < 0;
  const isBug10Triggered = subtotal > 1500;
  const isBug11Triggered = jacketOption === 'embroidered';

  return (
    <div className="bg-slate-50 dark:bg-zinc-950 text-slate-900 dark:text-zinc-100 font-sans min-h-full pb-16 select-none">
      {/* Top promo banner (context for Bugs #8 and #10) */}
      <div className="bg-sysdev-navy text-white px-4 py-2 text-xs font-medium flex items-center justify-center gap-2 border-b border-slate-800 text-center">
        <Truck className="w-4 h-4 text-sysdev-gold shrink-0" />
        <span>
          Free Davao City delivery on orders over{' '}
          <strong className="text-sysdev-gold">₱1,500</strong>. Use code{' '}
          <span className="text-sysdev-gold font-mono font-semibold">SYSDEV50</span> for ₱50 off.
        </span>
      </div>

      {inlineNotice && (
        <div
          className={`px-4 py-2 text-xs flex items-center justify-between gap-2 border-b ${
            inlineNotice.type === 'error'
              ? 'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-900'
              : inlineNotice.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-900'
              : 'bg-slate-100 text-slate-800 border-slate-200 dark:bg-zinc-900 dark:text-zinc-200 dark:border-zinc-800'
          }`}
        >
          <span className="flex items-center gap-1.5 font-medium">
            {inlineNotice.type === 'success' && <Check className="w-3.5 h-3.5 shrink-0" />}
            <span>{inlineNotice.text}</span>
          </span>
          <button
            type="button"
            onClick={() => setInlineNotice(null)}
            className="opacity-70 hover:opacity-100 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Store Navbar */}
      <header className="bg-white dark:bg-zinc-900 border-b border-slate-200 dark:border-zinc-800 px-4 sm:px-8 py-3.5">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-sysdev-navy flex items-center justify-center text-sysdev-gold">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-sm text-slate-900 dark:text-white block leading-tight">
                SysDEV Merch Store
              </span>
              <span className="text-[11px] text-slate-500 dark:text-zinc-400 block">
                Official AdDU merchandise
              </span>
            </div>
          </div>

          {/* Bug #12: Desynced cart badge count */}
          <div
            onContextMenu={(e) =>
              handleContextMenu(
                e,
                hasLanyardBadgeDesync,
                'Cart Badge Jumps by +3 on Lanyard Add',
                hasLanyardBadgeDesync ? 12 : undefined
              )
            }
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 cursor-pointer transition ${
              isBugDiscovered(12) ? 'bug-discovered' : ''
            }`}
          >
            <ShoppingCart className="w-4 h-4 text-sysdev-navy dark:text-sysdev-gold shrink-0" />
            <span className="text-xs font-medium">Cart</span>
            <span className="min-w-[22px] h-[22px] px-1.5 rounded-full bg-sysdev-navy text-sysdev-gold text-[11px] font-mono font-bold flex items-center justify-center">
              {badgeCount}
            </span>
          </div>
        </div>
      </header>

      {/* Catalog and Order Summary */}
      <div
        className={`max-w-6xl mx-auto px-4 ${
          viewportMode === 'mobile' ? 'py-6' : 'sm:px-8 py-8'
        } grid gap-6 items-start ${viewportMode === 'desktop' ? 'grid-cols-12' : 'grid-cols-1'}`}
      >
        <div className={`${viewportMode === 'desktop' ? 'col-span-7' : 'col-span-1'} space-y-5`}>
          <div className="border-b border-slate-200 dark:border-zinc-800 pb-3">
            <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Tag className="w-4 h-4 text-sysdev-navy dark:text-sysdev-gold" />
              <span>Catalog</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
              Second semester 2026-2027 release.
            </p>
          </div>

          {/* Varsity Jacket */}
          <div
            onContextMenu={(e) => handleContextMenu(e, false, 'Product Card: Varsity Jacket')}
            className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl p-5 space-y-4"
          >
            <div className="flex items-start gap-4">
              <div className="w-20 h-20 rounded-lg bg-slate-100 dark:bg-zinc-800 overflow-hidden shrink-0 border border-slate-200 dark:border-zinc-700">
                <img
                  src="https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=300&q=80"
                  alt="Varsity Jacket"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-[10px] font-medium uppercase tracking-wider bg-slate-100 text-slate-600 dark:bg-zinc-800 dark:text-zinc-300 px-2 py-0.5 rounded border border-slate-200 dark:border-zinc-700">
                    Apparel
                  </span>
                  {/* Bug #11: Unit price jumps to ₱12,000 when embroidered is selected */}
                  <span
                    onContextMenu={(e) =>
                      handleContextMenu(
                        e,
                        isBug11Triggered,
                        'Embroidery Option Price Extra-Zero Error',
                        isBug11Triggered ? 11 : undefined
                      )
                    }
                    className={`text-base font-bold font-mono text-sysdev-navy dark:text-sysdev-gold cursor-pointer ${
                      isBugDiscovered(11) ? 'bug-discovered px-1.5' : ''
                    }`}
                  >
                    ₱{jacketUnitPrice.toLocaleString()}.00
                  </span>
                </div>
                <h3 className="font-semibold text-sm text-slate-950 dark:text-white mt-1.5">
                  SAMAHAN SysDEV Varsity Jacket
                </h3>
                <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed mt-1">
                  Poly-wool fleece jacket with embroidered logo and quilted lining.
                </p>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-medium text-slate-700 dark:text-zinc-300">
                Customization
              </span>
              <div className="relative">
                <select
                  value={jacketOption}
                  onChange={(e) => setJacketOption(e.target.value as 'standard' | 'embroidered')}
                  onContextMenu={(e) =>
                    handleContextMenu(
                      e,
                      isBug11Triggered,
                      'Embroidery Option Price Extra-Zero Error',
                      isBug11Triggered ? 11 : undefined
                    )
                  }
                  className="appearance-none pl-3 pr-9 py-1.5 rounded-lg bg-white dark:bg-zinc-900 border border-slate-300 dark:border-zinc-700 text-xs font-medium text-slate-900 dark:text-white focus:outline-none cursor-pointer"
                >
                  <option value="standard">Standard (₱1,200.00)</option>
                  <option value="embroidered">Custom Embroidered Name (+₱100.00)</option>
                </select>
                <ChevronDown className="w-4 h-4 text-slate-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Bug #7: Quantity allows negative values below 0 */}
            <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-zinc-800">
              <span className="text-xs font-medium text-slate-600 dark:text-zinc-400">Quantity</span>

              <div
                onContextMenu={(e) =>
                  handleContextMenu(
                    e,
                    isBug7Triggered,
                    'Cart Quantity Allows Negative Values',
                    isBug7Triggered ? 7 : undefined
                  )
                }
                className={`flex items-center gap-1 bg-slate-100 dark:bg-zinc-800 p-1 rounded-lg border border-slate-200 dark:border-zinc-700 ${
                  isBugDiscovered(7) ? 'bug-discovered' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={handleJacketDecrement}
                  aria-label="Decrease jacket quantity"
                  className="w-7 h-7 rounded bg-white dark:bg-zinc-700 hover:bg-slate-200 dark:hover:bg-zinc-600 flex items-center justify-center transition cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-10 text-center font-mono font-semibold text-xs">{jacketQty}</span>
                <button
                  type="button"
                  onClick={handleJacketIncrement}
                  aria-label="Increase jacket quantity"
                  className="w-7 h-7 rounded bg-white dark:bg-zinc-700 hover:bg-slate-200 dark:hover:bg-zinc-600 flex items-center justify-center transition cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Woven Lanyard */}
          <div
            onContextMenu={(e) => handleContextMenu(e, false, 'Product Card: Woven Lanyard')}
            className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-start gap-4">
              {/* Bug #9: Displays wallet image instead of lanyard */}
              <div
                onContextMenu={(e) =>
                  handleContextMenu(e, true, 'Wrong Product Image for Lanyard', 9)
                }
                className={`w-20 h-20 rounded-lg bg-slate-100 dark:bg-zinc-800 overflow-hidden shrink-0 cursor-pointer border border-slate-200 dark:border-zinc-700 ${
                  isBugDiscovered(9) ? 'bug-discovered' : ''
                }`}
              >
                <img
                  src="https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=300&q=80"
                  alt="Lanyard"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <span className="text-[10px] font-medium uppercase tracking-wider bg-slate-100 text-slate-600 dark:bg-zinc-800 dark:text-zinc-300 px-2 py-0.5 rounded border border-slate-200 dark:border-zinc-700">
                  Accessory
                </span>
                <h4 className="font-semibold text-sm text-slate-900 dark:text-white mt-1.5">
                  SAMAHAN SysDEV Woven Lanyard & ID Holder
                </h4>
                <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
                  Satin-weave lanyard with metal clasp for AdDU IDs.
                </p>
                <span className="font-mono font-bold text-sm text-sysdev-navy dark:text-sysdev-gold mt-1.5 block">
                  ₱150.00
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
              {lanyardQty === 0 ? (
                <button
                  type="button"
                  onClick={handleAddLanyard}
                  onContextMenu={(e) => handleContextMenu(e, false, 'Add to Cart Button')}
                  className="px-3.5 py-2 bg-sysdev-gold hover:bg-sysdev-goldHover text-sysdev-dark rounded-lg font-semibold text-xs transition shrink-0 cursor-pointer"
                >
                  Add to Cart
                </button>
              ) : (
                <div
                  onContextMenu={(e) =>
                    handleContextMenu(
                      e,
                      hasLanyardBadgeDesync,
                      'Cart Badge Jumps by +3 on Lanyard Add',
                      hasLanyardBadgeDesync ? 12 : undefined
                    )
                  }
                  className={`flex items-center gap-1 bg-slate-100 dark:bg-zinc-800 p-1 rounded-lg border border-slate-200 dark:border-zinc-700 cursor-pointer ${
                    isBugDiscovered(12) ? 'bug-discovered' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={handleRemoveLanyard}
                    aria-label="Decrease lanyard quantity"
                    className="w-7 h-7 rounded bg-white dark:bg-zinc-700 hover:bg-slate-200 dark:hover:bg-zinc-600 flex items-center justify-center transition cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-10 text-center font-mono font-semibold text-xs">
                    {lanyardQty}
                  </span>
                  <button
                    type="button"
                    onClick={handleAddLanyard}
                    aria-label="Increase lanyard quantity"
                    className="w-7 h-7 rounded bg-white dark:bg-zinc-700 hover:bg-slate-200 dark:hover:bg-zinc-600 flex items-center justify-center transition cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className={`${viewportMode === 'desktop' ? 'col-span-5' : 'col-span-1'}`}>
          <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl p-5 space-y-4 sticky top-20">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-zinc-800 pb-3">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <ShoppingCart className="w-4 h-4 text-sysdev-navy dark:text-sysdev-gold" />
                <span>Order Summary</span>
              </h3>
            </div>

            <div className="space-y-2.5 text-xs border-b border-slate-100 dark:border-zinc-800 pb-4 font-mono">
              {!hasCartItems ? (
                <p className="text-slate-400 font-sans">No items in cart yet.</p>
              ) : (
                <>
                  {jacketQty !== 0 && (
                    <div
                      onContextMenu={(e) =>
                        handleContextMenu(
                          e,
                          isBug7Triggered,
                          isBug7Triggered
                            ? 'Cart Quantity Allows Negative Values'
                            : 'Varsity Jacket Summary Line',
                          isBug7Triggered ? 7 : undefined
                        )
                      }
                      className={`flex justify-between text-slate-700 dark:text-zinc-300 ${
                        isBug7Triggered ? 'cursor-pointer' : ''
                      }`}
                    >
                      <span>Varsity Jacket (x{jacketQty})</span>
                      <span className="font-semibold">
                        ₱{(jacketQty * jacketUnitPrice).toLocaleString()}.00
                      </span>
                    </div>
                  )}
                  {lanyardQty !== 0 && (
                    <div
                      onContextMenu={(e) =>
                        handleContextMenu(
                          e,
                          hasLanyardBadgeDesync,
                          hasLanyardBadgeDesync
                            ? 'Cart Badge Jumps by +3 on Lanyard Add'
                            : 'Woven Lanyard Summary Line',
                          hasLanyardBadgeDesync ? 12 : undefined
                        )
                      }
                      className="flex justify-between text-slate-700 dark:text-zinc-300 cursor-pointer"
                    >
                      <span>Woven Lanyard (x{lanyardQty})</span>
                      <span className="font-semibold">
                        ₱{(lanyardQty * lanyardUnitPrice).toLocaleString()}.00
                      </span>
                    </div>
                  )}
                </>
              )}
              <div
                onContextMenu={(e) =>
                  handleContextMenu(
                    e,
                    subtotal < 0,
                    subtotal < 0 ? 'Cart Quantity Allows Negative Values' : 'Subtotal Line',
                    subtotal < 0 ? 7 : undefined
                  )
                }
                className="flex justify-between text-slate-900 dark:text-white font-bold pt-2 border-t border-slate-200 dark:border-zinc-800"
              >
                <span>Subtotal</span>
                <span>₱{subtotal.toLocaleString()}.00</span>
              </div>
            </div>

            <div className="space-y-2.5 font-mono text-xs">
              <div
                onContextMenu={(e) =>
                  handleContextMenu(
                    e,
                    computedVat < 0,
                    computedVat < 0
                      ? 'Cart Quantity Allows Negative Values'
                      : 'VAT Line Item (12%)',
                    computedVat < 0 ? 7 : undefined
                  )
                }
                className="flex justify-between items-center p-2.5 rounded-lg bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800"
              >
                <span className="text-slate-600 dark:text-zinc-300">VAT (12%)</span>
                <span className="font-semibold text-slate-900 dark:text-white">
                  ₱{computedVat.toLocaleString()}.00
                </span>
              </div>

              {/* Bug #10: Still charges ₱150 delivery fee when subtotal > ₱1,500 */}
              <div
                onContextMenu={(e) =>
                  handleContextMenu(
                    e,
                    isBug10Triggered,
                    'Free Shipping Threshold Not Applied',
                    isBug10Triggered ? 10 : undefined
                  )
                }
                className={`flex justify-between items-center p-2.5 rounded-lg bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 cursor-pointer ${
                  isBugDiscovered(10) ? 'bug-discovered font-bold' : ''
                }`}
              >
                <span className="text-slate-600 dark:text-zinc-300">Delivery Fee</span>
                <span className="font-semibold text-slate-900 dark:text-white">
                  ₱{deliveryFee.toLocaleString()}.00
                </span>
              </div>

              {/* Bug #8: SYSDEV50 adds +₱50 instead of deducting -₱50 */}
              {appliedPromo && (
                <div
                  onContextMenu={(e) =>
                    handleContextMenu(
                      e,
                      true,
                      'Promo Code SYSDEV50 Adds ₱50 Instead of Deducting',
                      8
                    )
                  }
                  className={`flex justify-between items-center p-2.5 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 text-amber-900 dark:text-amber-200 cursor-pointer ${
                    isBugDiscovered(8) ? 'bug-discovered font-bold' : ''
                  }`}
                >
                  <span>Promo ({appliedPromo})</span>
                  <span className="font-semibold">+₱50.00</span>
                </div>
              )}
            </div>

            <form onSubmit={handleApplyPromo} className="flex items-center gap-2 pt-1">
              <input
                type="text"
                value={promoCodeInput}
                onChange={(e) => setPromoCodeInput(e.target.value)}
                placeholder="Promo code (SYSDEV50)"
                onContextMenu={(e) => handleContextMenu(e, false, 'Promo Code Input')}
                className="flex-1 px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-zinc-950 border border-slate-300 dark:border-zinc-700 text-xs font-mono uppercase focus:outline-none focus:ring-1 focus:ring-sysdev-navy transition"
              />
              <button
                type="submit"
                onContextMenu={(e) => handleContextMenu(e, false, 'Apply Promo Button')}
                className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white dark:bg-zinc-800 dark:hover:bg-zinc-700 rounded-lg text-xs font-semibold transition shrink-0 cursor-pointer"
              >
                Apply
              </button>
            </form>

            <div
              onContextMenu={(e) =>
                handleContextMenu(
                  e,
                  grandTotal < 0,
                  grandTotal < 0 ? 'Cart Quantity Allows Negative Values' : 'Order Total',
                  grandTotal < 0 ? 7 : undefined
                )
              }
              className="pt-3 border-t border-slate-300 dark:border-zinc-700 flex items-center justify-between"
            >
              <span className="font-bold text-sm text-slate-900 dark:text-white">Total</span>
              <span className="text-lg font-bold font-mono text-sysdev-navy dark:text-sysdev-gold">
                ₱{grandTotal.toLocaleString()}.00
              </span>
            </div>

            <button
              type="button"
              onClick={handleOrder}
              onContextMenu={(e) => handleContextMenu(e, false, 'Place Order Button')}
              className="w-full py-2.5 bg-sysdev-navy hover:bg-sysdev-blue text-white rounded-lg font-semibold text-xs transition flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>Place Order</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
