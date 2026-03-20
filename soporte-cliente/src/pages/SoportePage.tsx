import { useTicketForm } from '../hooks/useTicketForm';
import { InputField } from '../components/ui/InputField';

export const SoportePage = () => {
  const { 
    register, 
    submitHandler, 
    errors, 
    isSubmitting, 
    apiError, 
    isEditMode, 
    isLoadingData 
  } = useTicketForm();

  if (isLoadingData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-2xl font-semibold text-gray-600 animate-pulse">
          Cargando datos del ticket...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8">
        
        <div className="mb-8 border-b pb-4">
          <h1 className="text-3xl font-bold text-gray-900">
            {isEditMode ? 'Editar Ticket de Soporte' : 'Portal de Soporte Técnico'}
          </h1>
          <p className="text-gray-500 mt-2">
            {isEditMode 
              ? 'Modifica los detalles del ticket a continuación.' 
              : 'Por favor, detalla tu problema para que nuestro equipo pueda ayudarte.'}
          </p>
        </div>

        {apiError && (
          <div className="mb-6 p-4 bg-red-100 text-red-700 rounded-md border border-red-200">
            Error de conexión con el servidor. Revisa la consola para más detalles.
          </div>
        )}

        <form onSubmit={submitHandler} className="space-y-6">
          <h2 className="text-xl font-semibold text-gray-800 border-l-4 border-blue-500 pl-2">Datos de Contacto</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputField label="ID de Usuario" error={errors.id_usuario?.message} 
              registration={register('id_usuario', { required: 'El ID es obligatorio' })} />
              
            <InputField label="Nombre Completo" error={errors.nombre_usuario?.message} 
              registration={register('nombre_usuario', { required: 'El nombre es obligatorio' })} />
              
            <InputField label="Correo Electrónico" type="email" error={errors.correo?.message} 
              registration={register('correo', { 
                required: 'El correo es obligatorio',
                pattern: { value: /^\S+@\S+$/i, message: 'Formato de correo inválido' }
              })} />
              
            <InputField label="Teléfono" type="tel" error={errors.telefono?.message} 
              registration={register('telefono', { required: 'El teléfono es obligatorio' })} />
              
            <InputField label="Empresa" error={errors.empresa?.message} 
              registration={register('empresa', { required: 'La empresa es obligatoria' })} />
          </div>

          <h2 className="text-xl font-semibold text-gray-800 border-l-4 border-blue-500 pl-2 mt-8">Información del Entorno</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputField label="Producto afectado" error={errors.producto?.message} 
              registration={register('producto', { required: 'Especifica el producto' })} />
              
            <InputField label="Versión del Producto" error={errors.version_producto?.message} 
              registration={register('version_producto', { required: 'Especifica la versión' })} />
              
            <InputField label="Sistema Operativo" error={errors.sistema_operativo?.message} 
              registration={register('sistema_operativo', { required: 'El OS es obligatorio' })} />
              
            <InputField label="Fecha del Problema" type="date" error={errors.fecha_problema?.message} 
              registration={register('fecha_problema', { required: 'Selecciona una fecha' })} />
          </div>

          <h2 className="text-xl font-semibold text-gray-800 border-l-4 border-blue-500 pl-2 mt-8">Detalles de la Incidencia</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputField label="Tipo de Problema" error={errors.tipo_problema?.message} 
              registration={register('tipo_problema', { required: 'Requerido' })} />
              
            <InputField label="Prioridad (Alta, Media, Baja)" error={errors.prioridad?.message} 
              registration={register('prioridad', { required: 'Requerido' })} />
          </div>

          <div className="space-y-6 mt-6">
            <InputField isTextArea label="Descripción detallada del problema" error={errors.descripcion_problema?.message} 
              registration={register('descripcion_problema', { 
                required: 'Por favor, describe el problema',
                minLength: { value: 10, message: 'La descripción debe tener al menos 10 caracteres' }
              })} />
              
            <InputField isTextArea label="Acciones ya realizadas" error={errors.acciones_realizadas?.message} 
              registration={register('acciones_realizadas', { required: 'Indica qué has intentado hasta ahora' })} />
          </div>

          <div className="pt-6 flex justify-end">
            <button
              type="submit"
              disabled={isSubmitting}
              className={`px-8 py-3 rounded-md text-white font-bold text-lg transition-all ${
                isSubmitting ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 shadow-md hover:shadow-lg'
              }`}
            >
              {isSubmitting ? 'Guardando...' : (isEditMode ? 'Guardar Cambios' : 'Crear Ticket')}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};