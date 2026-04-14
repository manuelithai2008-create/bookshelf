import { CanDeactivateFn } from '@angular/router';

export const unsavedChangesGuard: CanDeactivateFn<any> = (component) => {

  if (component.hasChanges) {
    return confirm('Tienes cambios sin guardar. ¿Seguro que quieres salir?');
  }

  return true;
};