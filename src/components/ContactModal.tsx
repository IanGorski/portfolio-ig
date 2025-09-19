"use client";
import React, { useState } from "react";
import emailjs from '@emailjs/browser';
import styles from './styles/ContactModal.module.css';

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
        <div className={styles.overlay}>
            <div className={styles.modal}>
                <button onClick={onClose} className={styles.closeBtn} aria-label="Cerrar">×</button>
                <h2 className={styles.title}>Contacto</h2>
                {sent ? (
                    <div style={{ color: '#22c55e', textAlign: 'center', padding: '1rem 0' }}>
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
                            className={styles.field}
                            required
                        />
                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={form.email}
                            onChange={handleChange}
                            className={styles.field}
                            required
                        />
                        <textarea
                            name="message"
                            placeholder="Mensaje"
                            value={form.message}
                            onChange={handleChange}
                            className={`${styles.field} ${styles.textarea}`}
                            required
                        />
                        {error && <div className={styles.error}>{error}</div>}
                        <button type="submit" className={styles.submit}>
                            Enviar
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}
