import {
  ComponentFixture,
  TestBed,
} from '@angular/core/testing';

import { AppComponent } from './app.component';

describe('AppComponent', () => {

  let fixture: ComponentFixture<AppComponent>;
  let app: AppComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        AppComponent,
      ],
    }).compileComponents();
    fixture = TestBed.createComponent(AppComponent);
    app = fixture.componentInstance;
  });

  it('should create the app', () => {
    expect(app).toBeTruthy();
  });

  it('should list every suit, number and letter', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('app-carta-option .card').length).toBe(17);
    expect(compiled.querySelector('app-carta')).toBeNull();
  });

  it('should show the chosen card and update it on a new choice', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const pick = (text: string) => {
      const option = Array.from(
        compiled.querySelectorAll<HTMLElement>('app-carta-option .card'),
      ).find((el) => el.textContent?.trim() === text);
      option!.click();
      fixture.detectChanges();
    };
    const shown = () => compiled.querySelector('app-carta')?.textContent?.trim();

    pick(app.Naipes[0] as string);
    pick('A');
    expect(shown()).toBe('A' + app.Naipes[0]);
    pick('K');
    expect(shown()).toBe('K' + app.Naipes[0]);
  });

});
