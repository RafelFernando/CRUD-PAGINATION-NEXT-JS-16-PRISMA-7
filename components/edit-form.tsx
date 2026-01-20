'use client'

import { updateContact } from "@/lib/actions";
import { useFormState } from "react-dom";
import {SubmitButton} from "@/components/button";
import type { Contact } from "@/app/generated/prisma/client";

export default function UpdateForm({contact}: {contact: Contact}) {
    const UpdateContactWithId = updateContact.bind(null, contact.id);
    const [state, formAction] = useFormState(UpdateContactWithId, null);

    return (
        <div>
            <form action={formAction}>
                <div className="mb-5">
                    <label htmlFor="name" className="block text-sm font-medium text-gray-900">Full Name</label>
                    <input type="text"
                        id="name"
                        name="name"
                        placeholder="full name...." className="bg-gray-50 border border-gray-300 text-gray-900
                        rounded-sm focus:ring-blue-500focus:border-blue-500 block w-full p-2.5"
                        defaultValue={contact.name}
                    />
                    <div id="name-error" aria-live="polite" aria-atomic="true">
                        <p className="mt-2 text-sm text-red-500">{state?.Error?.name}</p>
                    </div>
                </div>

                <div className="mb-5">
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-900">Phone Number</label>
                    <input type="text"
                        id="phone"
                        name="phone"
                        placeholder="phone number...." className="bg-gray-50 border border-gray-300 text-gray-900
                        rounded-sm focus:ring-blue-500focus:border-blue-500 block w-full p-2.5"
                        defaultValue={contact.phone}
                    />
                    <div id="phone-error" aria-live="polite" aria-atomic="true">
                        <p className="mt-2 text-sm text-red-500">{state?.Error?.phone}</p>
                    </div>
                </div>

                <div id="error" aria-live="polite" aria-atomic="true">
                    <p className="mt-2 text-sm text-red-500">{state?.message}</p>
                </div>

                <SubmitButton label="update"/>
            </form>
        </div>
    );
}