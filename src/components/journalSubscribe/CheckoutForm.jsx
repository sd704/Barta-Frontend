import { motion } from "motion/react";
import { CreditCard, ShieldCheck } from "lucide-react";
import Field from "../journalForm/Field";
import { fadeUp } from "../../utils/animations";
import { cardCls, fieldCls } from "../../utils/journalMeta";

// Demo card form, prefilled; paying disables the button
const CheckoutForm = ({ paying, onPay }) => {
    return (
        <motion.form {...fadeUp()} onSubmit={(e) => { e.preventDefault(); onPay(); }} className={`${cardCls} h-fit space-y-4 p-6`}>
            <div className="flex items-end justify-between border-b border-black/8 pb-4">
                <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">Total</span>
                <span className="font-mono text-3xl font-semibold">$5.00</span>
            </div>
            <Field label="Card number">
                <div className="relative">
                    <CreditCard className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#71717a]" />
                    <input defaultValue="4242 4242 4242 4242" className={`${fieldCls} pl-9 font-mono`} />
                </div>
            </Field>
            <div className="grid grid-cols-2 gap-3">
                <Field label="Expiry"><input defaultValue="12 / 28" className={`${fieldCls} font-mono`} /></Field>
                <Field label="CVC"><input defaultValue="123" className={`${fieldCls} font-mono`} /></Field>
            </div>
            <button type="submit" disabled={paying} className="w-full rounded-sm bg-[#18181b] py-3 text-sm font-medium text-[#f4f3f0] hover:bg-[#18181b]/90 disabled:opacity-60 transition-colors">
                {paying ? "Processing…" : "Pay $5.00"}
            </button>
            <p className="flex items-center justify-center gap-1.5 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">
                <ShieldCheck className="size-3" /> Demo checkout · no real charge
            </p>
        </motion.form>
    );
}

export default CheckoutForm;
