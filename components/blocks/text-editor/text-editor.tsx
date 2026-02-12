import { ErrorMessage } from '@hookform/error-message';
import { Editor } from '@tinymce/tinymce-react';
import clsx from 'clsx';
import { useController, useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

// TINYMCE ESSENTIALS
import 'tinymce/tinymce';
import 'tinymce/models/dom';
import 'tinymce/icons/default';
import 'tinymce/themes/silver';
import 'tinymce/skins/ui/oxide/skin.min.css';

// PLUGINS
import 'tinymce/plugins/link';
import 'tinymce/plugins/lists';
import 'tinymce/plugins/advlist';

interface TextEditorProps {
  className?: string;
  id: string;
  children: string;
  testId?: string;
  handleEditorInit?: () => void;
}

export const TextEditor = ({ className = '', id, children, testId, handleEditorInit = () => {} }: TextEditorProps) => {
  const { t } = useTranslation();

  const {
    control,
    formState: { errors },
  } = useFormContext();

  const {
    field: { onChange, onBlur },
  } = useController({
    control,
    name: id,
    rules: { validate: (value) => !!value || t('common.errors.required') },
  });

  return (
    <div className={clsx('', { [className]: true })}>
      <label htmlFor={id} data-testid={`${testId}-label`} className={clsx('mb-2 inline-block break-words')}>
        {children}
      </label>
      <Editor
        id={id}
        onBlur={onBlur}
        onInit={() => handleEditorInit()}
        onEditorChange={(value) => onChange(value)}
        init={{
          menubar: false,
          branding: false,
          skin: false,
          content_css: false,
          plugins: 'link lists advlist',
          toolbar:
            'undo redo | bold italic underline strikethrough | link | numlist bullist indent outdent | removeformat',
          content_style:
            '@font-face { font-family: "Fabrik"; font-weight: 400; src: url("/fonts/Fabrik-Regular.otf") format("opentype")} @font-face { font-family: "Fabrik"; font-weight: 700; src: url("/fonts/Fabrik-Bold.otf") format("opentype")} #tinymce {font-family: Fabrik;',
        }}
      />
      <ErrorMessage errors={errors} name={id} as="p" className="mt-1 font-bold text-carnation" />
    </div>
  );
};
