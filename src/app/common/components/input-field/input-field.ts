import {Component, forwardRef, Input} from '@angular/core';
import {ControlValueAccessor, NG_VALUE_ACCESSOR} from '@angular/forms';

@Component({
  selector: 'app-input-field',
  imports: [],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputField),
      multi: true
    }
  ],
  templateUrl: './input-field.html',
  styleUrl: './input-field.css'
})
export class InputField implements ControlValueAccessor {

    value: string | null = null;
    isDisabled = false;

    @Input() id: string | null = null;
    @Input() name: string | null = null;
    @Input() placeholder: string|null= null;
    @Input() type: "text"| "password" | "email" ='text'

    writeValue(obj: any): void {
        this.value = obj;
    }

    registerOnChange(fn: any): void {
        this.onChange = fn;
    }


    registerOnTouched(fn: any): void {
        this.onTouched = fn;
    }

    setDisabledState?(isDisabled: boolean): void {
        this.isDisabled = isDisabled;
    }

    onTouched: () => void = () => { return; };
    onChange: (value: string) => void = () => { return; };

    onInput(event: Event) {
      this.value = (event.target as HTMLInputElement).value;
      this.onChange(this.value);
      this.onTouched();
    }
}