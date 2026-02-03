import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";

const Popup = ({ isShow, setIsShow }) => {
    return (
        <Dialog.Root open={isShow} onOpenChange={setIsShow}>
            <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm animate-in fade-in duration-300" />
                <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white p-8 shadow-2xl animate-in fade-in zoom-in duration-300">
                    <Dialog.Title className="text-2xl font-bold mb-4 text-gray-800">
                        Special Offer!
                    </Dialog.Title>
                    <Dialog.Description className="text-gray-600 mb-6">
                        Get exclusive deals on your next trip. Contact us now!
                    </Dialog.Description>

                    <div className="flex flex-col gap-4">
                        <button
                            onClick={() => setIsShow(false)}
                            className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 active:scale-95"
                        >
                            Grab the Deal
                        </button>
                    </div>

                    <Dialog.Close asChild>
                        <button
                            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-2 rounded-full hover:bg-gray-100 transition-colors"
                            aria-label="Close"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </Dialog.Close>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
};

export default Popup;
