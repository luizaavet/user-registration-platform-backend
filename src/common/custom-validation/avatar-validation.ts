import { registerDecorator, ValidationOptions } from 'class-validator';

export function IsImageDataUrlOrHttpsUrl(
  validationOptions?: ValidationOptions,
) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      name: 'isImageDataUrlOrHttpsUrl',
      target: object.constructor,
      propertyName,
      options: validationOptions,
      validator: {
        validate(value: unknown) {
          if (typeof value !== 'string') return false;

          const isBase64Image =
            /^data:image\/(png|jpeg|jpg|webp);base64,[A-Za-z0-9+/=]+$/.test(
              value,
            );

          const isHttpsUrl = /^https:\/\/.+/.test(value);

          return isBase64Image || isHttpsUrl;
        },
      },
    });
  };
}
