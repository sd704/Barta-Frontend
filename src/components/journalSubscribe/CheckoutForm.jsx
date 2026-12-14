import { CreditCard, ShieldCheck } from "lucide-react";
import Field from "../journalForm/Field";
import { Input } from "../common/Field";
import RaisedPanel from "../common/RaisedPanel";
import Button from "../common/Button";
import { fadeUp } from "../../utils/animations";

// Demo card form, prefilled; paying disables the button
const CheckoutForm = ({ paying, onPay }) => {
    return (
        <RaisedPanel {...fadeUp()} className="h-fit">
            <form onSubmit={(e) => { e.preventDefault(); onPay(); }} className="flex flex-col gap-4">
                <div className="flex items-end justify-between border-b border-divider pb-4">
                    <span className="label">Total</span>
                    <span className="font-mono text-3xl font-semibold tabular-nums text-ink">$5.00</span>
                </div>
                <Field label="Card number">
                    <div className="relative">
                        <CreditCard className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
                        <Input defaultValue="4242 4242 4242 4242" className="pl-12" />
                    </div>
                </Field>
                <div className="grid grid-cols-2 gap-4">
                    <Field label="Expiry"><Input defaultValue="12 / 28" /></Field>
                    <Field label="CVC"><Input defaultValue="123" /></Field>
                </div>
                <Button type="submit" full disabled={paying} className="mt-4">
                    {paying ? "Processing…" : "Pay $5.00"}
                </Button>
                <p className="micro flex items-center justify-center gap-1.5">
                    <ShieldCheck className="size-3" aria-hidden="true" /> Demo checkout · no real charge
                </p>
            </form>
        </RaisedPanel>
    );
}

export default CheckoutForm;
