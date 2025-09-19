"use client";
import React, { useState } from "react";
import emailjs from '@emailjs/browser';

export default function ContactModal({ open, onClose }: { open: boolean; onClose: () => void }) {
    const [form, setForm] = useState({ name: "", email: "", message: "" });
    const [sent, setSent] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const SERVICE_ID = "service_7ivt8eg";
    const TEMPLATE_ID = "template_qlp3iki";
    const PUBLIC_KEY = "9yoXJYzfUgi5FeXKJ";

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!form.name || !form.email || !form.message) {
            setError("Completa todos los campos.");
            return;
        }
        setError("");
        try {
            await emailjs.send(SERVICE_ID, TEMPLATE_ID, {
                name: form.name,
                email: form.email,
                message: form.message,
                title: "Nuevo contacto desde portfolio"
            }, PUBLIC_KEY);
            setSent(true);
        } catch {
            setError("No se pudo enviar el mensaje. Intenta más tarde.");
        }
    };

    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div className="bg-white dark:bg-zinc-900 rounded-xl shadow-lg p-6 w-full max-w-md relative">
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 text-gray-500 hover:text-blue-600 text-xl font-bold"
                    aria-label="Cerrar"
                >
                    ×
                </button>
                <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-zinc-100">Contacto</h2>
                {sent ? (
                    <div className="text-green-600 dark:text-green-400 text-center py-6">
                        ¡Mensaje enviado! Pronto te responderé.
                    </div>
                ) : (
                    <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
                        <input
                            type="text"
                            name="name"
                            placeholder="Nombre"
                            value={form.name}
                            onChange={handleChange}
                            className="border rounded px-3 py-2 focus:outline-blue-500 bg-gray-50 dark:bg-zinc-800 text-gray-900 dark:text-zinc-100"
                            required
                        />
                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={form.email}
                            onChange={handleChange}
                            className="border rounded px-3 py-2 focus:outline-blue-500 bg-gray-50 dark:bg-zinc-800 text-gray-900 dark:text-zinc-100"
                            required
                        />
                        <textarea
                            name="message"
                            placeholder="Mensaje"
                            value={form.message}
                            onChange={handleChange}
                            className="border rounded px-3 py-2 min-h-[80px] focus:outline-blue-500 bg-gray-50 dark:bg-zinc-800 text-gray-900 dark:text-zinc-100"
                            required
                        />
                        {error && <div className="text-red-500 text-sm">{error}</div>}
                        <button
                            type="submit"
                            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded mt-2 transition-colors"
                        >
                            Enviar
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}
