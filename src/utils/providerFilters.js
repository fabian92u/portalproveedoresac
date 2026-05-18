export const initialProviderFilters = {
  razonSocial: '',
  ruc: '',
  correo: '',
  estado: 'todos',
}

export function filterProviders(providers, filters) {
  return providers.filter((provider) => {
    const matchesRazonSocial = provider.razonSocial
      .toLowerCase()
      .includes(filters.razonSocial.trim().toLowerCase())

    const matchesRuc = provider.ruc
      .toLowerCase()
      .includes(filters.ruc.trim().toLowerCase())

    const matchesCorreo = provider.correo
      .toLowerCase()
      .includes(filters.correo.trim().toLowerCase())

    const matchesEstado =
      filters.estado === 'todos' ||
      provider.estado.toLowerCase() === filters.estado.toLowerCase()

    return matchesRazonSocial && matchesRuc && matchesCorreo && matchesEstado
  })
}
