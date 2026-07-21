'use client';

import React from 'react';
import CreateEventStepper from '@/features/organizer/components/CreateEventStepper';

export default function EditarEventoOrganizadorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = React.use(params);
  return <CreateEventStepper initialEventId={id} />;
}
