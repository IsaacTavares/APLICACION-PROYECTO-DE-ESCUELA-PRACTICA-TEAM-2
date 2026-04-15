import { Injectable } from '@angular/core';
import { getMessaging, getToken } from "firebase/messaging";

@Injectable({
    providedIn: 'root'
})
export class FirebaseService {

    async solicitarPermiso() {

        const messaging = getMessaging();

        try {

            const token = await getToken(messaging, {
                vapidKey: 'BKMF9l-nNTObEXKNhfy2VR69yGwX8o-1KW-n8FR-pHPbkRyVBAt88IRZ3W2vjIYRjZOunHUxPIgLLj07-Bo2y1k'
            });

            console.log("TOKEN:", token);

            await fetch('http://localhost:3000/api/tokens', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ token })
            });

        } catch (error) {
            console.error("Error:", error);
        }
    }
}