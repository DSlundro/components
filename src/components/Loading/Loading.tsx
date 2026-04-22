import './Loading.css';

export interface LoadingProps {
  /** Size of the loading spinner */
  size?: 'small' | 'medium' | 'large';
  /** Optional custom className */
  className?: string;
}

const sizeMap = {
  small: 'loading--small',
  medium: 'loading--medium',
  large: 'loading--large',
};

export const Loading = ({ size = 'medium', className = '' }: LoadingProps) => {
  return (
    <div className={`loading ${sizeMap[size]} ${className}`}>
      <div className="loading__spinner" />
    </div>
  );
};