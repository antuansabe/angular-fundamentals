import { TestBed } from '@angular/core/testing';
import { AppModule } from './app.module';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  it('renders exercises and a product list', async () => {
    await TestBed.configureTestingModule({
      imports: [AppModule],
    }).compileComponents();

    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const app = fixture.nativeElement as HTMLElement;
    expect(app.querySelector('h1')).toBeTruthy();
    expect(app.querySelector('img')).toBeTruthy();
  });
});
